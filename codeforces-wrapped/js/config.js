/* ===== Config: constants and shared app state ===== */
const DAY = 86400;
const ALL_TAGS = [
    "implementation", "math", "greedy", "dp", "data structures", "brute force", "constructive algorithms",
    "graphs", "sortings", "binary search", "dfs and similar", "trees", "strings", "number theory", "combinatorics",
    "two pointers", "bitmasks", "geometry", "dsu", "shortest paths", "probabilities", "divide and conquer", "hashing",
    "games", "matrices", "flows", "string suffix structures", "graph matchings", "fft", "2-sat", "ternary search"
];

const RANK_THEMES = [
    { match: "legendary grandmaster", accent: "#ff3b5c", accent2: "#f59e0b" },
    { match: "grandmaster", accent: "#f87171", accent2: "#fb7185" },
    { match: "master", accent: "#fb923c", accent2: "#fbbf24" },
    { match: "candidate master", accent: "#c084fc", accent2: "#818cf8" },
    { match: "expert", accent: "#60a5fa", accent2: "#38bdf8" },
    { match: "specialist", accent: "#2dd4bf", accent2: "#38bdf8" },
    { match: "pupil", accent: "#4ade80", accent2: "#2dd4bf" },
    { match: "newbie", accent: "#94a3b8", accent2: "#64748b" }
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

// App mode: "wrapped" or "roadmap"
let appMode = "wrapped";
let lastBundle = null;
let roadmapFilter = "all";
