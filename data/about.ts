// ═══════════════════════════════════════════════════════════════════════════
// 关于我数据
// ═══════════════════════════════════════════════════════════════════════════
//
// 这个文件包含个人简介、联系方式和社交媒体链接
// 用于 About 和 Contact 页面
//
// 职责: 个人信息数据的唯一来源
//
// ═══════════════════════════════════════════════════════════════════════════

// ───────────────────────────────────────────────────────────────────────────
// 个人简介
// ───────────────────────────────────────────────────────────────────────────

/**
 * 关于我信息
 */
export const ABOUT_INFO = {
    name: "Alex Chen",
    tagline: "UI/UX Designer crafting delightful digital experiences",
    bio: `I'm a passionate UI/UX designer with over 5 years of experience creating 
user-centered digital products. I specialize in mobile app design, design systems, 
and brand identity.

My approach combines data-driven insights with creative problem-solving to deliver 
designs that are not only beautiful but also highly functional and accessible.

When I'm not designing, you can find me exploring new design tools, contributing 
to open-source projects, or sharing my knowledge through workshops and mentorship.`,

    location: "San Francisco, CA",
    availability: "Open to freelance projects",

    // 统计数据 (可选)
    stats: {
        experience: "5+ years",
        projects: "50+ delivered",
        clients: "20+ happy clients"
    }
};

// ───────────────────────────────────────────────────────────────────────────
// 社交媒体链接
// ───────────────────────────────────────────────────────────────────────────

/**
 * 社交媒体和作品展示平台链接
 */
export const SOCIAL_LINKS = [
    {
        platform: "LinkedIn",
        url: "https://linkedin.com/in/alexchen",
        icon: "💼"
    },
    {
        platform: "Dribbble",
        url: "https://dribbble.com/alexchen",
        icon: "🏀"
    },
    {
        platform: "Behance",
        url: "https://behance.net/alexchen",
        icon: "🎨"
    },
    {
        platform: "Twitter",
        url: "https://twitter.com/alexchen",
        icon: "🐦"
    },
    {
        platform: "GitHub",
        url: "https://github.com/alexchen",
        icon: "💻"
    }
];

// ───────────────────────────────────────────────────────────────────────────
// 联系方式
// ───────────────────────────────────────────────────────────────────────────

/**
 * 联系信息
 */
export const CONTACT_INFO = {
    email: "hello@alexchen.design",
    phone: "(415) 555-0123", // 可选
    resume: "/resume-alex-chen.pdf", // 简历下载链接 (可选)
};
