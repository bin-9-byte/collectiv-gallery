// ═══════════════════════════════════════════════════════════════════════════
// 艺术品数据
// ═══════════════════════════════════════════════════════════════════════════
//
// 这个文件包含画廊网站使用的所有艺术品数据
// 包括首页展示的精选作品和 On View 页面的完整目录
//
// 职责: 艺术品数据的唯一来源
// 未来扩展: 可以替换为 API 调用或从 JSON 文件加载
//
// ═══════════════════════════════════════════════════════════════════════════

import { Artwork } from '../types/artwork';

// ═══════════════════════════════════════════════════════════════════════════
// 首页精选艺术品
// ═══════════════════════════════════════════════════════════════════════════

// ───────────────────────────────────────────────────────────────────────────
// 摄影作品
// ───────────────────────────────────────────────────────────────────────────

export const PHOTOGRAPHY_ITEMS: Artwork[] = [
    {
        title: "Eclipsed Horizons",
        artist: "Lena Koval",
        image: "https://picsum.photos/seed/lena/800/1000",
        aspect: "aspect-[4/5]"
    },
    {
        title: "Nighttime Reverie",
        artist: "Miles Grant",
        image: "https://picsum.photos/seed/miles/1200/800",
        aspect: "aspect-[3/2]"
    }
];

// ───────────────────────────────────────────────────────────────────────────
// 绘画作品
// ───────────────────────────────────────────────────────────────────────────

export const PAINTING_ITEMS: Artwork[] = [
    {
        title: "Tidal Memory",
        artist: "Sienna Mori",
        image: "https://picsum.photos/seed/sienna/800/600",
        aspect: "aspect-[4/3]"
    },
    {
        title: "Digital Afterglow",
        artist: "Harper Quinn",
        image: "https://picsum.photos/seed/harper/800/600",
        aspect: "aspect-[4/3]"
    },
    {
        title: "Urban Disruption",
        artist: "Dominic Ward",
        image: "https://picsum.photos/seed/dominic/800/600",
        aspect: "aspect-[4/3]"
    }
];

// ───────────────────────────────────────────────────────────────────────────
// 雕塑作品
// ───────────────────────────────────────────────────────────────────────────

export const SCULPTURE_ITEMS: Artwork[] = [
    {
        title: "Absence, Presence",
        artist: "Simone Lee",
        image: "https://picsum.photos/seed/simone/800/600",
        aspect: "aspect-[4/3]"
    },
    {
        title: "Turbulent Flow",
        artist: "Kellen Vargas",
        image: "https://picsum.photos/seed/kellen/800/600",
        aspect: "aspect-[4/3]"
    },
    {
        title: "Electric Bloom",
        artist: "Zane Wilder",
        image: "https://picsum.photos/seed/zane/800/600",
        aspect: "aspect-[4/3]"
    }
];

// ═══════════════════════════════════════════════════════════════════════════
// On View 页面完整艺术品目录
// ═══════════════════════════════════════════════════════════════════════════

// ───────────────────────────────────────────────────────────────────────────
// 绘画与素描
// ───────────────────────────────────────────────────────────────────────────

export const ON_VIEW_PAINTING: Artwork[] = [
    { title: "Fractured Light", artist: "Nova Pierce", price: "$1,600.00", year: "2024", image: "https://picsum.photos/seed/fractured/800/1000", aspect: "aspect-[4/5]" },
    { title: "Synaptic Pulse", artist: "Orion Fisk", price: "$8,200.00", year: "2016", image: "https://picsum.photos/seed/synaptic/1200/800", aspect: "aspect-[3/2]" },
    { title: "Shifting Skies", artist: "Aiden Cross", price: "$5,700.00", year: "2017", image: "https://picsum.photos/seed/shifting/800/800", aspect: "aspect-square" },
    { title: "Invisible Layers", artist: "Mira Blackwell", price: "$2,800.00", year: "2025", image: "https://picsum.photos/seed/invisible/1000/700", aspect: "aspect-[3/2]" },
    { title: "Gardener", artist: "Skylar Faye", price: "$4,800.00", year: "2019", image: "https://picsum.photos/seed/gardener/800/1200", aspect: "aspect-[2/3]" },
    { title: "Labyrinth of Silence", artist: "Calla Grey", price: "$820.00", year: "2011", image: "https://picsum.photos/seed/labyrinth/800/800", aspect: "aspect-square" },
    { title: "Silent Paradox", artist: "Roman Knight", price: "$1,200.00", year: "2022", image: "https://picsum.photos/seed/silent/1200/800", aspect: "aspect-[3/2]" },
];

// ───────────────────────────────────────────────────────────────────────────
// 摄影作品
// ───────────────────────────────────────────────────────────────────────────

export const ON_VIEW_PHOTOGRAPHY: Artwork[] = [
    { title: "Gym Floor", artist: "Sienna Mori", price: "$5,200.00", year: "2024", image: "https://picsum.photos/seed/gym/800/1000", aspect: "aspect-[4/5]" },
    { title: "Urban Mirage", artist: "Elijah Ruiz", price: "$950.00", year: "2019", image: "https://picsum.photos/seed/urban/800/600", aspect: "aspect-[4/3]" },
    { title: "Big Biscuit", artist: "Cassia Storm", price: "$1,900.00", year: "2025", image: "https://picsum.photos/seed/biscuit/800/800", aspect: "aspect-square" },
    { title: "Cracks in the Fabric", artist: "Nova Stroud", price: "$2,700.00", year: "2024", image: "https://picsum.photos/seed/cracks/1000/600", aspect: "aspect-[5/3]" },
    { title: "Back Ink", artist: "Allegra Holt", price: "$3,100.00", year: "2012", image: "https://picsum.photos/seed/backink/800/1000", aspect: "aspect-[4/5]" },
    { title: "Beneath the Surface", artist: "Asher Cole", price: "$9,200.00", year: "2015", image: "https://picsum.photos/seed/beneath/800/1100", aspect: "aspect-[3/4]" },
    { title: "Embrace", artist: "Lyla Avery", price: "$840.00", year: "2021", image: "https://picsum.photos/seed/embrace/800/800", aspect: "aspect-square" },
    { title: "The Quiet Riot", artist: "Leo Carter", price: "$4,500.00", year: "2008", image: "https://picsum.photos/seed/riot/800/800", aspect: "aspect-square" },
];

// ───────────────────────────────────────────────────────────────────────────
// 雕塑作品
// ───────────────────────────────────────────────────────────────────────────

export const ON_VIEW_SCULPTURE: Artwork[] = [
    { title: "Tension", artist: "Roman Ashford", price: "$2,300.00", year: "2016", image: "https://picsum.photos/seed/tension/1200/600", aspect: "aspect-[2/1]" },
    { title: "Absence, Presence", artist: "Simone Lee", price: "$4,800.00", year: "2023", image: "https://picsum.photos/seed/absence/800/600", aspect: "aspect-[4/3]" },
    { title: "Turbulent Flow", artist: "Kellen Vargas", price: "$9,200.00", year: "2025", image: "https://picsum.photos/seed/turbulent/800/800", aspect: "aspect-square" },
    { title: "Awake", artist: "Finn Larson", price: "$10,500.00", year: "2014", image: "https://picsum.photos/seed/awake/800/1200", aspect: "aspect-[2/3]" },
    { title: "Electric Bloom", artist: "Zane Wilder", price: "$12,900.00", year: "2021", image: "https://picsum.photos/seed/electric/800/800", aspect: "aspect-square" },
    { title: "Disrupted Eden", artist: "Sage Andrew", price: "$4,800.00", year: "2022", image: "https://picsum.photos/seed/eden/800/1000", aspect: "aspect-[4/5]" },
    { title: "Convergence of Time", artist: "Zia Ward", price: "$10,800.00", year: "2018", image: "https://picsum.photos/seed/convergence/1000/800", aspect: "aspect-[5/4]" },
];
