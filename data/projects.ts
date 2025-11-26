// ═══════════════════════════════════════════════════════════════════════════
// 设计项目数据
// ═══════════════════════════════════════════════════════════════════════════
//
// 这个文件包含作品集网站使用的所有设计项目数据
// 包括首页展示的精选项目和 Portfolio 页面的完整案例
//
// 职责: 设计项目数据的唯一来源
// 替代: artworks.ts (艺术品 → 设计项目)
//
// ═══════════════════════════════════════════════════════════════════════════

import { Project } from '../types/project';

// ═══════════════════════════════════════════════════════════════════════════
// 首页精选项目
// ═══════════════════════════════════════════════════════════════════════════

/**
 * 首页精选项目 (3-4 个代表作)
 * 用于首页 Hero Section 下方的精选展示
 */
export const FEATURED_PROJECTS: Project[] = [
    {
        title: "E-Commerce Mobile App Redesign",
        client: "ShopFlow Inc.",
        role: "Lead UI/UX Designer",
        coverImage: "https://picsum.photos/seed/ecommerce-app/1200/800",
        category: "Mobile Design",
        tags: ["Mobile", "E-commerce", "iOS/Android"],
        year: "2024",
        duration: "4 months",
        description: "Complete redesign of a mobile shopping experience, focusing on streamlined checkout flow and personalized recommendations.",
        tools: ["Figma", "Adobe XD", "Principle"],
        aspect: "aspect-[3/2]"
    },
    {
        title: "Fintech Dashboard UI",
        client: "PayStream",
        role: "UI Designer",
        coverImage: "https://picsum.photos/seed/fintech-dashboard/800/1000",
        category: "UI/UX Design",
        tags: ["Dashboard", "Fintech", "Web"],
        year: "2023",
        duration: "3 months",
        description: "Designing an intuitive dashboard for managing financial transactions and analytics.",
        tools: ["Figma", "Framer"],
        aspect: "aspect-[4/5]"
    },
    {
        title: "Brand Identity - Coffee Co.",
        client: "Morning Brew",
        role: "Brand Designer",
        coverImage: "https://picsum.photos/seed/coffee-brand/800/800",
        category: "Branding",
        tags: ["Logo", "Brand Identity", "Print"],
        year: "2023",
        description: "Complete brand identity system for a artisanal coffee company.",
        tools: ["Illustrator", "Photoshop"],
        aspect: "aspect-square"
    },
    {
        title: "SaaS Landing Page",
        client: "CloudSync",
        role: "Web Designer",
        coverImage: "https://picsum.photos/seed/saas-landing/1200/800",
        category: "Web Design",
        tags: ["Landing Page", "SaaS", "Conversion"],
        year: "2024",
        description: "High-converting landing page design for B2B SaaS product.",
        tools: ["Figma", "Webflow"],
        aspect: "aspect-[3/2]"
    }
];

// ═══════════════════════════════════════════════════════════════════════════
// Portfolio 页面完整项目列表
// ═══════════════════════════════════════════════════════════════════════════

// ───────────────────────────────────────────────────────────────────────────
// UI/UX Design 项目
// ───────────────────────────────────────────────────────────────────────────

export const UI_UX_PROJECTS: Project[] = [
    { title: "Fitness Tracking App", client: "HealthTech", role: "UX Designer", coverImage: "https://picsum.photos/seed/fitness-app/800/1000", category: "UI/UX Design", year: "2024", tags: ["Mobile", "Health"], aspect: "aspect-[4/5]" },
    { title: "Project Management Tool", client: "TaskFlow", role: "Lead Designer", coverImage: "https://picsum.photos/seed/pm-tool/1200/800", category: "UI/UX Design", year: "2023", tags: ["Web", "Productivity"], aspect: "aspect-[3/2]" },
    { title: "Food Delivery Platform", client: "QuickEats", role: "UI/UX Designer", coverImage: "https://picsum.photos/seed/food-delivery/800/800", category: "Mobile Design", year: "2023", tags: ["Mobile", "Delivery"], aspect: "aspect-square" },
    { title: "Banking App Interface", client: "SecureBank", role: "Senior Designer", coverImage: "https://picsum.photos/seed/banking-app/1000/700", category: "Mobile Design", year: "2024", tags: ["Fintech", "Security"], aspect: "aspect-[3/2]" },
    { title: "Travel Booking App", client: "Wanderlust", role: "UX Lead", coverImage: "https://picsum.photos/seed/travel-app/800/1200", category: "Mobile Design", year: "2023", tags: ["Travel", "Booking"], aspect: "aspect-[2/3]" },
    { title: "Educational Platform", client: "LearnHub", role: "Product Designer", coverImage: "https://picsum.photos/seed/edu-platform/800/800", category: "UI/UX Design", year: "2022", tags: ["Education", "Web"], aspect: "aspect-square" },
    { title: "Healthcare Portal", client: "MedConnect", role: "UI Designer", coverImage: "https://picsum.photos/seed/healthcare/1200/800", category: "UI/UX Design", year: "2023", tags: ["Healthcare", "Portal"], aspect: "aspect-[3/2]" },
];

// ───────────────────────────────────────────────────────────────────────────
// Branding 项目
// ───────────────────────────────────────────────────────────────────────────

export const BRANDING_PROJECTS: Project[] = [
    { title: "Tech Startup Branding", client: "InnovateX", role: "Brand Designer", coverImage: "https://picsum.photos/seed/tech-brand/800/1000", category: "Branding", year: "2024", aspect: "aspect-[4/5]" },
    { title: "Restaurant Identity", client: "Bella Vista", role: "Art Director", coverImage: "https://picsum.photos/seed/restaurant-brand/800/600", category: "Branding", year: "2023", aspect: "aspect-[4/3]" },
    { title: "Fashion Label", client: "Urban Threads", role: "Brand Strategist", coverImage: "https://picsum.photos/seed/fashion-brand/800/800", category: "Branding", year: "2023", aspect: "aspect-square" },
    { title: "Eco-Friendly Product Line", client: "GreenChoice", role: "Brand Designer", coverImage: "https://picsum.photos/seed/eco-brand/1000/600", category: "Branding", year: "2024", aspect: "aspect-[5/3]" },
    { title: "Fitness Studio Branding", client: "PulseGym", role: "Creative Director", coverImage: "https://picsum.photos/seed/gym-brand/800/1000", category: "Branding", year: "2022", aspect: "aspect-[4/5]" },
];

// ───────────────────────────────────────────────────────────────────────────
// Web Design 项目
// ───────────────────────────────────────────────────────────────────────────

export const WEB_PROJECTS: Project[] = [
    { title: "Corporate Website", client: "TechCorp Solutions", role: "Web Designer", coverImage: "https://picsum.photos/seed/corporate-web/1200/600", category: "Web Design", year: "2024", aspect: "aspect-[2/1]" },
    { title: "Portfolio Website", client: "Creative Agency", role: "UI/Web Designer", coverImage: "https://picsum.photos/seed/portfolio-web/800/600", category: "Web Design", year: "2023", aspect: "aspect-[4/3]" },
    { title: "E-learning Platform", client: "SkillUp", role: "Product Designer", coverImage: "https://picsum.photos/seed/elearning-web/800/800", category: "Web Design", year: "2023", aspect: "aspect-square" },
    { title: "Real Estate Platform", client: "HomeFind", role: "Lead Designer", coverImage: "https://picsum.photos/seed/realestate-web/800/1200", category: "Web Design", year: "2024", aspect: "aspect-[2/3]" },
    { title: "News Portal Redesign", client: "Daily Chronicle", role: "UX Designer", coverImage: "https://picsum.photos/seed/news-web/800/800", category: "Web Design", year: "2022", aspect: "aspect-square" },
    { title: "Music Streaming Service", client: "SoundWave", role: "UI/UX Designer", coverImage: "https://picsum.photos/seed/music-web/800/1000", category: "Web Design", year: "2023", aspect: "aspect-[4/5]" },
    { title: "Event Platform", client: "Eventify", role: "Product Designer", coverImage: "https://picsum.photos/seed/event-web/1000/800", category: "Web Design", year: "2024", aspect: "aspect-[5/4]" },
];
