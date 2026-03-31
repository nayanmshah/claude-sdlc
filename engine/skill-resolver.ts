import type { Skill, ResolvedSkill, SkillOverride } from './types.js';
import type { SkillRegistry } from './skill-registry.js';

/**
 * Resolves a skill's final prompt by walking the inheritance chain (MRO)
 * and merging sections according to override/extend rules.
 *
 * Section merge rules:
 *  - override: most-specific class that declares override for a section wins entirely
 *  - extend:   all classes that declare extend are concatenated, base-first
 *  - implicit: first (most specific) definition is used; no accumulation
 */
export class SkillResolver {
  constructor(private registry: SkillRegistry) {}

  resolve(skillName: string, projectOverride?: SkillOverride): ResolvedSkill {
    const mro = this.buildMRO(skillName, projectOverride);
    const skills = mro.map(name => {
      if (name === '__project_override__') return this.syntheticSkill(projectOverride!);
      return this.registry.get(name);
    });

    const sections = this.mergeSections(skills);
    const prompt = this.buildPrompt(sections, skills[0].frontmatter.sections ?? Object.keys(sections));

    return { name: skillName, sections, prompt, mro };
  }

  /**
   * Build MRO (Method Resolution Order) using C3 linearization.
   * Result is ordered most-specific → least-specific (like Python's __mro__).
   */
  private buildMRO(skillName: string, projectOverride?: SkillOverride): string[] {
    const chain: string[] = [];

    // Project override sits at the top of the chain
    if (projectOverride) {
      chain.push('__project_override__');
      const overrideExtends = projectOverride.extends ?? skillName;
      chain.push(...this.chainFrom(overrideExtends));
    } else {
      chain.push(...this.chainFrom(skillName));
    }

    // Inject mixins: each mixin is spliced in after the first class that declares it
    // For simplicity, mixins are appended before the base (they're leaf concerns)
    const allMixins = this.collectMixins(chain.filter(n => n !== '__project_override__'), projectOverride);
    const withMixins = this.injectMixins(chain, allMixins);

    return withMixins;
  }

  private chainFrom(skillName: string): string[] {
    const chain: string[] = [];
    let current: string | null | undefined = skillName;
    while (current) {
      if (chain.includes(current)) break; // cycle guard
      chain.push(current);
      const skill = this.registry.get(current);
      current = skill.frontmatter.extends;
    }
    return chain;
  }

  private collectMixins(chain: string[], projectOverride?: SkillOverride): string[] {
    const seen = new Set<string>();
    const mixins: string[] = [];

    // Project-level mixins first
    for (const m of (projectOverride?.mixins ?? [])) {
      if (!seen.has(m)) { seen.add(m); mixins.push(m); }
    }
    // Then per-skill mixins (most specific to least)
    for (const skillName of chain) {
      if (!this.registry.has(skillName)) continue;
      for (const m of (this.registry.get(skillName).frontmatter.mixins ?? [])) {
        if (!seen.has(m)) { seen.add(m); mixins.push(m); }
      }
    }
    return mixins;
  }

  private injectMixins(chain: string[], mixins: string[]): string[] {
    // Insert mixins between the concrete skills and the base
    // Strategy: insert each mixin right after the last concrete skill in the chain
    const insertAt = Math.max(1, chain.length - 1);
    return [...chain.slice(0, insertAt), ...mixins, ...chain.slice(insertAt)];
  }

  private mergeSections(skills: Skill[]): Record<string, string> {
    // Collect all known sections across the chain
    const allSections = new Set<string>();
    for (const skill of skills) {
      for (const s of Object.keys(skill.sections)) allSections.add(s);
      for (const s of (skill.frontmatter.sections ?? [])) allSections.add(s);
    }

    const result: Record<string, string> = {};

    for (const section of allSections) {
      result[section] = this.mergeSection(section, skills);
    }

    return result;
  }

  /**
   * Merge a single section across the MRO chain.
   *
   * Priority:
   *  1. override  → most-specific class that declares override wins, done
   *  2. extend    → if any class declares extend, accumulate all (base-first)
   *  3. implicit  → take from most-specific class that defines the section
   */
  private mergeSection(section: string, skills: Skill[]): string {
    // 1. Check for override (most specific first = skills[0])
    for (const skill of skills) {
      if (skill.frontmatter.override?.includes(section) && skill.sections[section]) {
        return skill.sections[section];
      }
    }

    // 2. Check if any class opts into extend mode
    const extendMode = skills.some(s => s.frontmatter.extend?.includes(section));

    if (extendMode) {
      // Accumulate base-first (reverse the MRO for base→specific ordering)
      const parts: string[] = [];
      for (const skill of [...skills].reverse()) {
        if (skill.sections[section]?.trim()) {
          parts.push(skill.sections[section]);
        }
      }
      return parts.join('\n\n');
    }

    // 3. Implicit inheritance: first definition in MRO (most specific)
    for (const skill of skills) {
      if (skill.sections[section]?.trim()) {
        return skill.sections[section];
      }
    }

    return '';
  }

  private buildPrompt(sections: Record<string, string>, order: string[]): string {
    const parts: string[] = [];
    for (const sectionName of order) {
      const content = sections[sectionName];
      if (content?.trim()) {
        const heading = sectionName
          .split('-')
          .map(w => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ');
        parts.push(`## ${heading}\n\n${content}`);
      }
    }
    return parts.join('\n\n---\n\n');
  }

  private syntheticSkill(override: SkillOverride): Skill {
    return {
      frontmatter: {
        name: '__project_override__',
        version: '0.0.0',
        abstract: false,
        extends: override.extends,
        mixins: override.mixins ?? [],
        sections: Object.keys(override.sections ?? {}),
        override: override.override ?? [],
        extend: override.extend ?? [],
      },
      sections: override.sections ?? {},
      filePath: '__project_override__',
    };
  }
}
