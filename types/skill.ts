// ═══════════════════════════════════════════════════════════════════════════
// 技能类型定义
// ═══════════════════════════════════════════════════════════════════════════
//
// 这个文件定义设计师的技能数据结构
// 用于 About 页面的技能展示
//
// ═══════════════════════════════════════════════════════════════════════════

/**
 * 技能分类
 * 
 * 按技能类型分组
 */
export type SkillCategory =
    | 'Design Tools'    // 设计工具 (Figma, Sketch, Adobe XD, etc.)
    | 'Prototyping'     // 原型工具 (Framer, Principle, etc.)
    | 'Development'     // 开发技能 (HTML, CSS, React, etc.)
    | 'Soft Skills';    // 软技能 (Leadership, Communication, etc.)

/**
 * 技能等级 (可选)
 */
export type SkillLevel =
    | 'Beginner'        // 初学者
    | 'Intermediate'    // 中级
    | 'Advanced'        // 高级
    | 'Expert';         // 专家

/**
 * 技能接口
 * 
 * 表示设计师掌握的各种技能
 */
export interface Skill {
    /** 技能名称 */
    name: string;

    /** 技能分类 */
    category: SkillCategory;

    /** 
     * 熟练度等级 (可选)
     * 用于展示技能掌握程度
     */
    level?: SkillLevel;

    /** 
     * 图标 (可选)
     * 可以是 emoji 或图标类名
     */
    icon?: string;
}
