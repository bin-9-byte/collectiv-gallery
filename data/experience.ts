// ═══════════════════════════════════════════════════════════════════════════
// 工作经历与经验数据
// ═══════════════════════════════════════════════════════════════════════════
//
// 这个文件包含个人的工作经历、教育背景、获奖和演讲经历
// 用于 About 页面的经历时间线展示
//
// 职责: 经历数据的唯一来源
// 替代: events.ts (活动事件 → 个人经历)
//
// ═══════════════════════════════════════════════════════════════════════════

import { Experience } from '../types/experience';

// ───────────────────────────────────────────────────────────────────────────
// 工作经历
// ───────────────────────────────────────────────────────────────────────────

export const WORK_EXPERIENCE: Experience[] = [
    {
        title: "Senior UI/UX Designer",
        company: "TechFlow Inc.",
        location: "San Francisco, CA",
        period: "2022 - Present",
        type: "Work",
        description: "Leading design initiatives for mobile and web products, managing a team of 3 designers.",
        highlights: [
            "Redesigned flagship mobile app, resulting in 40% increase in user engagement",
            "Established design system used across 5+ product lines",
            "Mentored junior designers and conducted design workshops"
        ]
    },
    {
        title: "UI Designer",
        company: "Creative Studio",
        location: "New York, NY",
        period: "2020 - 2022",
        type: "Work",
        description: "Designed digital products for clients across various industries including fintech, healthcare, and e-commerce.",
        highlights: [
            "Delivered 15+ client projects with 95% satisfaction rate",
            "Specialized in mobile-first design approach",
            "Collaborated with cross-functional teams"
        ]
    },
    {
        title: "Junior Designer",
        company: "StartupHub",
        location: "Remote",
        period: "2019 - 2020",
        type: "Work",
        description: "Supported senior designers on various projects, focused on UI design and prototyping.",
        highlights: [
            "Contributed to 10+ product launches",
            "Developed proficiency in Figma and Adobe Creative Suite"
        ]
    }
];

// ───────────────────────────────────────────────────────────────────────────
// 教育背景
// ───────────────────────────────────────────────────────────────────────────

export const EDUCATION: Experience[] = [
    {
        title: "Bachelor of Fine Arts in Graphic Design",
        company: "Design University",
        location: "Los Angeles, CA",
        period: "2015 - 2019",
        type: "Education",
        description: "Focused on digital design, typography, and user experience principles.",
        highlights: [
            "Dean's List all semesters",
            "Senior thesis on mobile UX patterns",
            "Founded campus design club"
        ]
    },
    {
        title: "UX Design Certificate",
        company: "Google UX Design Professional Certificate",
        period: "2021",
        type: "Education",
        description: "Comprehensive program covering user research, wireframing, prototyping, and usability testing."
    }
];

// ───────────────────────────────────────────────────────────────────────────
// 获奖荣誉
// ───────────────────────────────────────────────────────────────────────────

export const AWARDS: Experience[] = [
    {
        title: "Best Mobile App Design",
        company: "Design Awards 2024",
        period: "March 2024",
        type: "Award",
        description: "Recognized for innovative e-commerce mobile app design"
    },
    {
        title: "Dribbble Shot of the Year",
        company: "Dribbble",
        period: "2023",
        type: "Award",
        description: "Featured design work received over 10k likes"
    }
];

// ───────────────────────────────────────────────────────────────────────────
// 演讲与分享 (可选)
// ───────────────────────────────────────────────────────────────────────────

export const SPEAKING: Experience[] = [
    {
        title: "Design Systems in Small Teams",
        company: "Design Conference 2023",
        location: "Austin, TX",
        period: "September 2023",
        type: "Speaking",
        description: "Gave a talk on building scalable design systems with limited resources"
    }
];
