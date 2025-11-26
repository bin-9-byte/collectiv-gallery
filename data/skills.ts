// ═══════════════════════════════════════════════════════════════════════════
// 技能数据
// ═══════════════════════════════════════════════════════════════════════════
//
// 这个文件包含设计师的技能列表
// 用于 About 页面的技能展示
//
// 职责: 技能数据的唯一来源
// 替代: team.ts (团队成员 → 个人技能)
//
// ═══════════════════════════════════════════════════════════════════════════

import { Skill } from '../types/skill';

/**
 * 技能列表
 * 
 * 按类别组织的完整技能清单
 */
export const SKILLS_LIST: Skill[] = [
    // ─────────────────────────────────────────────────────────────────────────
    // 设计工具
    // ─────────────────────────────────────────────────────────────────────────

    { name: "Figma", category: "Design Tools", level: "Expert", icon: "🎨" },
    { name: "Sketch", category: "Design Tools", level: "Advanced", icon: "✏️" },
    { name: "Adobe XD", category: "Design Tools", level: "Advanced", icon: "🔷" },
    { name: "Photoshop", category: "Design Tools", level: "Advanced", icon: "🖼️" },
    { name: "Illustrator", category: "Design Tools", level: "Advanced", icon: "🎭" },

    // ─────────────────────────────────────────────────────────────────────────
    // 原型工具
    // ─────────────────────────────────────────────────────────────────────────

    { name: "Framer", category: "Prototyping", level: "Advanced", icon: "⚡" },
    { name: "Principle", category: "Prototyping", level: "Intermediate", icon: "🎬" },
    { name: "ProtoPie", category: "Prototyping", level: "Intermediate", icon: "🥧" },

    // ─────────────────────────────────────────────────────────────────────────
    // 开发技能
    // ─────────────────────────────────────────────────────────────────────────

    { name: "HTML/CSS", category: "Development", level: "Advanced", icon: "💻" },
    { name: "JavaScript", category: "Development", level: "Intermediate", icon: "⚙️" },
    { name: "React", category: "Development", level: "Intermediate", icon: "⚛️" },
    { name: "Tailwind CSS", category: "Development", level: "Advanced", icon: "🎨" },

    // ─────────────────────────────────────────────────────────────────────────
    // 软技能
    // ─────────────────────────────────────────────────────────────────────────

    { name: "User Research", category: "Soft Skills", level: "Expert", icon: "🔍" },
    { name: "Design Thinking", category: "Soft Skills", level: "Expert", icon: "💡" },
    { name: "Team Leadership", category: "Soft Skills", level: "Advanced", icon: "👥" },
    { name: "Client Communication", category: "Soft Skills", level: "Advanced", icon: "💬" },
    { name: "Agile/Scrum", category: "Soft Skills", level: "Advanced", icon: "🏃" },
];

/**
 * 按类别分组的技能
 * 
 * 用于在 UI 中按类别展示技能
 */
export const SKILLS_BY_CATEGORY = {
    designTools: SKILLS_LIST.filter(s => s.category === 'Design Tools'),
    prototyping: SKILLS_LIST.filter(s => s.category === 'Prototyping'),
    development: SKILLS_LIST.filter(s => s.category === 'Development'),
    softSkills: SKILLS_LIST.filter(s => s.category === 'Soft Skills'),
};
