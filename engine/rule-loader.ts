import { readFileSync, readdirSync, statSync, existsSync } from 'fs';
import { join, extname } from 'path';
import matter from 'gray-matter';
import type { Rule } from './types.js';

export class RuleLoader {
  private rules = new Map<string, Rule>();
  private rulesRoot: string;

  constructor(rulesRoot: string) {
    this.rulesRoot = rulesRoot;
    this.load();
  }

  private load(): void {
    if (!existsSync(this.rulesRoot)) return;
    this.scanDir(this.rulesRoot);
  }

  private scanDir(dir: string): void {
    for (const entry of readdirSync(dir)) {
      const fullPath = join(dir, entry);
      const stat = statSync(fullPath);
      if (stat.isDirectory()) {
        this.scanDir(fullPath);
      } else if (extname(entry) === '.md') {
        this.loadRule(fullPath);
      }
    }
  }

  private loadRule(filePath: string): void {
    const raw = readFileSync(filePath, 'utf-8');
    const parsed = matter(raw);
    const fm = parsed.data as Partial<Rule>;

    if (!fm.name) return;

    const rule: Rule = {
      name: fm.name,
      content: parsed.content.trim(),
      appliesTo: fm.appliesTo,
      injectInto: fm.injectInto ?? 'constraints',
    };

    this.rules.set(rule.name, rule);
  }

  getRulesForStage(stageName: string, ruleNames?: string[]): Rule[] {
    const result: Rule[] = [];
    for (const rule of this.rules.values()) {
      const stageMatch = !rule.appliesTo || rule.appliesTo.includes(stageName);
      const nameMatch = !ruleNames || ruleNames.includes(rule.name);
      if (stageMatch && nameMatch) result.push(rule);
    }
    return result;
  }

  get(name: string): Rule | undefined {
    return this.rules.get(name);
  }

  list(): Rule[] {
    return [...this.rules.values()];
  }
}
