/* ===== Config: constants and shared app state ===== */
const DAY = 86400;
const ALL_TAGS = [
    "implementation", "math", "greedy", "dp", "data structures", "brute force", "constructive algorithms",
    "graphs", "sortings", "binary search", "dfs and similar", "trees", "strings", "number theory", "combinatorics",
    "two pointers", "bitmasks", "geometry", "dsu", "shortest paths", "probabilities", "divide and conquer", "hashing",
    "games", "matrices", "flows", "string suffix structures", "graph matchings", "fft", "2-sat", "ternary search"
];

const RANK_THEMES = [
    { match: "legendary grandmaster", accent: "#ff3366", accent2: "#fbbf24" },
    { match: "grandmaster", accent: "#ff4d6d", accent2: "#fb7185" },
    { match: "master", accent: "#ff9f1c", accent2: "#ffd166" },
    { match: "candidate master", accent: "#d946ef", accent2: "#8b5cf6" },
    { match: "expert", accent: "#38bdf8", accent2: "#6366f1" },
    { match: "specialist", accent: "#2dd4bf", accent2: "#38bdf8" },
    { match: "pupil", accent: "#22c55e", accent2: "#10b981" },
    { match: "newbie", accent: "#e2e8f0", accent2: "#38bdf8" }
];

// Shared state
let cards = [];
let current = 0;
let navDir = 1;
let viewMode = "story";
let runId = 0;
let cachedProblemset = null;
let lastSummary = null;

// Period selector state: 30, 60, 90, or 0 = full career
let rangeDays = 30;
const bundleCache = {};

// Practice plan state
let recPools = { weak: [], level: [], explore: [] };
let recPick = { weak: [], level: [], explore: [] };
let recTab = "weak";
let recPage = { weak: 0, level: 0, explore: 0 };
