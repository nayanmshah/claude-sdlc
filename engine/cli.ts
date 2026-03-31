#!/usr/bin/env node
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { Command } from 'commander';
import yaml from 'js-yaml';
import chalk from 'chalk';
import { Orchestrator } from './orchestrator.js';
import type { ProjectConfig } from './types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, '..');

const paths = {
  skillsRoot: join(ROOT, 'skills'),
  workflowsRoot: join(ROOT, 'workflows'),
  rulesRoot: join(ROOT, 'rules'),
  projectsRoot: join(ROOT, 'projects'),
};

const orchestrator = new Orchestrator(paths);
const program = new Command();

program
  .name('sdlc')
  .description('Claude SDLC Marketplace — OOP skill orchestration')
  .version('0.1.0');

// ─── init ──────────────────────────────────────────────────────────────────────
program
  .command('init')
  .description('Initialize a new project pipeline')
  .requiredOption('--project <name>', 'Project name')
  .requiredOption('--domain <domain>', 'Project domain (web, mobile, ml, api, data-engineering)')
  .option('--workflow <workflow>', 'Workflow to use', 'standard')
  .option('--description <desc>', 'Project description')
  .action((opts) => {
    const config: ProjectConfig = {
      project: opts.project,
      domain: opts.domain,
      workflow: opts.workflow,
      description: opts.description,
    };
    const state = orchestrator.init(config);
    console.log(chalk.green(`✓ Project "${opts.project}" initialized`));
    console.log(chalk.dim(`  Workflow: ${opts.workflow} (${state.stages.length} stages)`));
    console.log(chalk.dim(`  Stages: ${state.stages.map(s => s.name).join(' → ')}`));
  });

// ─── status ────────────────────────────────────────────────────────────────────
program
  .command('status')
  .description('Show pipeline status for a project')
  .requiredOption('--project <name>', 'Project name')
  .action((opts) => {
    const state = orchestrator.getState(opts.project);
    console.log(chalk.bold(`\nPipeline: ${state.project} (${state.workflow})\n`));
    for (const stage of state.stages) {
      const icon = { pending: '○', in_progress: '◑', completed: '●', skipped: '⊘', failed: '✗' }[stage.status];
      const color = { pending: chalk.dim, in_progress: chalk.yellow, completed: chalk.green, skipped: chalk.gray, failed: chalk.red }[stage.status];
      console.log(`  ${color(icon)} ${color(stage.name)}`);
    }
    const next = orchestrator.getNextStage(opts.project);
    if (next) console.log(chalk.bold(`\nNext: ${next.name}`));
    else console.log(chalk.bold.green('\nPipeline complete!'));
  });

// ─── resolve ───────────────────────────────────────────────────────────────────
program
  .command('resolve')
  .description('Resolve and print the skill prompt for a stage')
  .requiredOption('--project <name>', 'Project name')
  .requiredOption('--stage <stage>', 'Stage name')
  .option('--with-context', 'Include previous artifact context')
  .action((opts) => {
    if (opts.withContext) {
      const prompt = orchestrator.buildStagePrompt(opts.project, opts.stage);
      process.stdout.write(prompt);
    } else {
      const resolved = orchestrator.resolveStageSkill(opts.project, opts.stage);
      console.log(chalk.dim(`MRO: ${resolved.mro.join(' → ')}\n`));
      process.stdout.write(resolved.prompt);
    }
  });

// ─── next ──────────────────────────────────────────────────────────────────────
program
  .command('next')
  .description('Print the resolved prompt for the next pending stage')
  .requiredOption('--project <name>', 'Project name')
  .action((opts) => {
    const stage = orchestrator.getNextStage(opts.project);
    if (!stage) {
      console.log(chalk.green('Pipeline complete — no pending stages.'));
      return;
    }
    console.log(chalk.bold(`\nStage: ${stage.name}\n`));
    const prompt = orchestrator.buildStagePrompt(opts.project, stage.name);
    process.stdout.write(prompt);
  });

// ─── complete ──────────────────────────────────────────────────────────────────
program
  .command('complete')
  .description('Mark a stage as complete and save its artifact')
  .requiredOption('--project <name>', 'Project name')
  .requiredOption('--stage <stage>', 'Stage name')
  .requiredOption('--artifact <file>', 'Path to artifact file')
  .action((opts) => {
    const content = readFileSync(opts.artifact, 'utf-8');
    orchestrator.completeStage(opts.project, opts.stage, content);
    console.log(chalk.green(`✓ Stage "${opts.stage}" completed`));
    const next = orchestrator.getNextStage(opts.project);
    if (next) console.log(chalk.dim(`Next stage: ${next.name}`));
    else console.log(chalk.green('Pipeline complete!'));
  });

// ─── list-skills ───────────────────────────────────────────────────────────────
program
  .command('list-skills')
  .description('List all registered skills')
  .action(() => {
    const registry = (orchestrator as any).registry;
    const skills = registry.list();
    console.log(chalk.bold('\nRegistered Skills:\n'));
    for (const skill of skills) {
      const tag = skill.frontmatter.abstract ? chalk.dim(' [abstract]') : '';
      const ext = skill.frontmatter.extends ? chalk.dim(` extends: ${skill.frontmatter.extends}`) : '';
      console.log(`  ${chalk.cyan(skill.frontmatter.name)}${tag}${ext}`);
    }
  });

program.parse();
