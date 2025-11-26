// ═══════════════════════════════════════════════════════════════════════════
// 活动数据
// ═══════════════════════════════════════════════════════════════════════════
//
// 这个文件包含画廊网站使用的所有活动和事件数据
// 包括顶部活动栏、本月活动和下月活动
//
// 职责: 活动数据的唯一来源
// 未来扩展: 可以替换为 API 调用或从 CMS 加载
//
// ═══════════════════════════════════════════════════════════════════════════

import { Event } from '../types/event';

// ───────────────────────────────────────────────────────────────────────────
// 顶部活动栏精选活动
// ───────────────────────────────────────────────────────────────────────────

export const TOP_EVENTS: Event[] = [
    {
        title: "Fractured Realities",
        date: "Mar 27th, 7pm",
        type: "Workshop",
    },
    {
        title: "Echoes of the Void",
        date: "Apr 11th, 11am",
        type: "Artist Talk",
    },
    {
        title: "Rewired Perceptions",
        date: "May 2nd, 6pm",
        type: "Lecture",
    },
];

// ───────────────────────────────────────────────────────────────────────────
// 本月活动日程
// ───────────────────────────────────────────────────────────────────────────

export const THIS_MONTH_EVENTS: Event[] = [
    { title: "Rhythms in Red", date: "Mar 8th, 7pm", type: "Lecture" },
    { title: "Chasing Infinity", date: "Mar 12th, 6pm", type: "Artist Talk" },
    { title: "Veins of the City", date: "Mar 15th, 4pm", type: "Workshop" },
    { title: "Polarity Shift", date: "Mar 16th, 5pm", type: "Artist Talk" },
    { title: "Invisible Threads", date: "Mar 19th, 7pm", type: "Workshop" },
    { title: "Rebel Forms", date: "Mar 22nd, 6pm", type: "Workshop" },
    { title: "Whispers in the Dark", date: "Mar 24th, 7pm", type: "Lecture" },
    { title: "Abstract Geometry", date: "Mar 27th, 5pm", type: "Workshop" },
];

// ───────────────────────────────────────────────────────────────────────────
// 下月活动预告
// ───────────────────────────────────────────────────────────────────────────

export const NEXT_MONTH_EVENTS: Event[] = [
    { title: "Fractured Realities", date: "Mar 27th, 7pm", type: "Workshop" },
    { title: "Fractured Realities", date: "Apr 11th, 4pm", type: "Workshop" },
    { title: "Fractured Realities", date: "Apr 15th, 6pm", type: "Lecture" },
    { title: "Fractured Realities", date: "Apr 22nd, 2pm", type: "Workshop" },
];
