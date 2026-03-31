import { readFileSync, readdirSync, statSync, existsSync } from 'fs';
import { join, relative, extname } from 'path';
import matter from 'gray-matter';
import type { Skill, SkillFrontmatter } from './types.js';

export class SkillRegistry {
  private skills = new Map<string, Skill>();
  private skillsRoot: string;

  constructor(skillsRoot: string) {
    this.skillsRoot = skillsRoot;
    this.load();
  }

  private load(): void {
    this.scanDir(this.skillsRoot);
  }

  private scanDir(dir: string): void {
    if (!existsSync(dir)) return;
    for (const entry of readdirSync(dir)) {
      const fullPath = join(dir, entry);
      const stat = statSync(fullPath);
      if (stat.isDirectory()) {
        this.scanDir(fullPath);
      } else if (extname(entry) === '.md') {
        this.loadSkill(fullPath);
      }
    }
  }

  private loadSkill(filePath: string): void {
    const raw = readFileSync(filePath, 'utf-8');
    const parsed = matter(raw);
    const frontmatter = parsed.data as SkillFrontmatter;

    if (!frontmatter.name) return; // not a skill file

    const sections = this.parseSections(parsed.content);
    const skill: Skill = { frontmatter, sections, filePath };

    // Register under the skill's declared name
    this.skills.set(frontmatter.name, skill);

    // Also register under relative path from skills root (without extension)
    const rel = relative(this.skillsRoot, filePath).replace(/\.md$/, '');
    if (rel !== frontmatter.name) {
      this.skills.set(rel, skill);
    }
  }

  private parseSections(content: string): Record<string, string> {
    const sections: Record<string, string> = {};
    // Split on ## headings
    const parts = content.split(/^## /m);
    for (const part of parts) {
      if (!part.trim()) continue;
      const newlineIdx = part.indexOf('\n');
      if (newlineIdx === -1) continue;
      const heading = part.slice(0, newlineIdx).trim().toLowerCase().replace(/\s+/g, '-');
      const body = part.slice(newlineIdx + 1).trim();
      sections[heading] = body;
    }
    return sections;
  }

  get(name: string): Skill {
    const skill = this.skills.get(name);
    if (!skill) {
      throw new Error(`Skill not found: "${name}". Available: ${[...this.skills.keys()].join(', ')}`);
    }
    return skill;
  }

  has(name: string): boolean {
    return this.skills.has(name);
  }

  list(): Skill[] {
    // Deduplicate (same skill may be registered under multiple keys)
    const seen = new Set<string>();
    const result: Skill[] = [];
    for (const skill of this.skills.values()) {
      if (!seen.has(skill.filePath)) {
        seen.add(skill.filePath);
        result.push(skill);
      }
    }
    return result;
  }

  reload(): void {
    this.skills.clear();
    this.load();
  }
}
