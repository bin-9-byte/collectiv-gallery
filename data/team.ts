// ═══════════════════════════════════════════════════════════════════════════
// 团队成员数据
// ═══════════════════════════════════════════════════════════════════════════
//
// 这个文件包含画廊领导团队的成员信息
// 用于 About 页面的团队展示
//
// 职责: 团队数据的唯一来源
// 未来扩展: 可以添加更多字段如 bio, contact, social links 等
//
// ═══════════════════════════════════════════════════════════════════════════

// ───────────────────────────────────────────────────────────────────────────
// 团队成员数据结构
// ───────────────────────────────────────────────────────────────────────────

/**
 * 领导团队成员接口
 * 
 * 包含展示团队成员所需的基本信息
 */
export interface LeadershipMember {
    /** 成员姓名 */
    name: string;

    /** 职位头衔 */
    role: string;

    /** 头像图片 URL */
    image: string;
}

// ───────────────────────────────────────────────────────────────────────────
// 领导团队成员列表
// ───────────────────────────────────────────────────────────────────────────

export const LEADERSHIP_TEAM: LeadershipMember[] = [
    { name: "Emmett King", role: "Executive Director", image: "https://picsum.photos/seed/emmett_art/400/400" },
    { name: "Juno Frost", role: "Senior Curator", image: "https://picsum.photos/seed/juno_art/400/400" },
    { name: "Elias Moore", role: "Archive Director", image: "https://picsum.photos/seed/elias_art/400/400" },
    { name: "Dax Miller", role: "Communications Director", image: "https://picsum.photos/seed/dax_art/400/400" },
    { name: "Quinn Beck", role: "Events Director", image: "https://picsum.photos/seed/quinn_art/400/400" },
    { name: "Gia Stone", role: "Chief Investment Officer", image: "https://picsum.photos/seed/gia_art/400/400" },
];
