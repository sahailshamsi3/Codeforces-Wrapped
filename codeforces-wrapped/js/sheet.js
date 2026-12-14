/* ===== Practice Sheet: Topic-Wise Curated Problems (from questions.txt) ===== */
const SHEET_STORAGE_KEY = "cf_sheet_done_v1";

const SHEET_DATA = [
    {
        category: "Core Techniques",
        topics: [
            {
                name: "Implementation",
                tags: [{ label: "implementation", url: "https://codeforces.com/problemset?tags=implementation" }],
                problems: [
                    { rating: 800, id: "4A", name: "Watermelon" },
                    { rating: 800, id: "71A", name: "Way Too Long Words" },
                    { rating: 800, id: "231A", name: "Team" },
                    { rating: 800, id: "282A", name: "Bit++" },
                    { rating: 800, id: "266A", name: "Stones on the Table" },
                    { rating: 800, id: "677A", name: "Vanya and Fence" },
                    { rating: 800, id: "1520A", name: "Do Not Be Distracted!" },
                    { rating: 900, id: "580A", name: "Kefa and First Steps" },
                    { rating: 1000, id: "118A", name: "String Task" },
                    { rating: 1000, id: "1352D", name: "Alice, Bob and Candies" },
                    { rating: 1100, id: "1409B", name: "Minimum Product" },
                    { rating: 1200, id: "1352C", name: "K-th Not Divisible by n" },
                    { rating: 1300, id: "1360E", name: "Polygon" }
                ]
            },
            {
                name: "Brute Force",
                tags: [{ label: "brute force", url: "https://codeforces.com/problemset?tags=brute+force" }],
                problems: [
                    { rating: 800, id: "546A", name: "Soldier and Bananas" },
                    { rating: 800, id: "467A", name: "George and Accommodation" },
                    { rating: 900, id: "337A", name: "Puzzles" },
                    { rating: 1000, id: "1141A", name: "Game 23" },
                    { rating: 1300, id: "1360E", name: "Polygon" },
                    { rating: 1500, id: "1352E", name: "Special Elements" },
                    { rating: 1500, id: "550A", name: "Two Substrings" },
                    { rating: 1500, id: "1167B", name: "Lost Numbers" }
                ]
            },
            {
                name: "Greedy",
                tags: [{ label: "greedy", url: "https://codeforces.com/problemset?tags=greedy" }],
                problems: [
                    { rating: 800, id: "1472B", name: "Fair Division" },
                    { rating: 800, id: "1399B", name: "Gifts Fixing" },
                    { rating: 900, id: "1374B", name: "Multiply by 2, divide by 6" },
                    { rating: 1000, id: "1374C", name: "Move Brackets" },
                    { rating: 1000, id: "1427A", name: "Avoiding Zero" },
                    { rating: 1100, id: "1360C", name: "Similar Pairs" },
                    { rating: 1200, id: "1409C", name: "Yet Another Array Restoration" },
                    { rating: 1200, id: "1399C", name: "Boats Competition" },
                    { rating: 1300, id: "1285B", name: "Just Eat It!" },
                    { rating: 1400, id: "1409D", name: "Decrease the Sum of Digits" },
                    { rating: 1500, id: "1399D", name: "Binary String To Subsequences" }
                ]
            },
            {
                name: "Sortings",
                tags: [{ label: "sortings", url: "https://codeforces.com/problemset?tags=sortings" }],
                problems: [
                    { rating: 800, id: "1360B", name: "Honest Coach" },
                    { rating: 900, id: "160A", name: "Twins" },
                    { rating: 1200, id: "492B", name: "Vanya and Lanterns" },
                    { rating: 1200, id: "1472D", name: "Even-Odd Game" },
                    { rating: 1200, id: "1311B", name: "WeirdSort" },
                    { rating: 1500, id: "276C", name: "Little Girl and Maximum Sum" },
                    { rating: 1700, id: "1000C", name: "Covered Points Count" }
                ]
            },
            {
                name: "Two Pointers",
                tags: [{ label: "two pointers", url: "https://codeforces.com/problemset?tags=two+pointers" }],
                note: "Only 4 listed: use tag filter 1200–1700 for more.",
                problems: [
                    { rating: 1000, id: "1352D", name: "Alice, Bob and Candies" },
                    { rating: 1400, id: "279B", name: "Books" },
                    { rating: 1700, id: "602B", name: "Approximating a Constant Range" },
                    { rating: 1700, id: "1475D", name: "Cleaning the Phone" }
                ]
            },
            {
                name: "Binary Search",
                tags: [{ label: "binary search", url: "https://codeforces.com/problemset?tags=binary+search" }],
                problems: [
                    { rating: 1100, id: "706B", name: "Interesting drink" },
                    { rating: 1200, id: "474B", name: "Worms" },
                    { rating: 1400, id: "1201C", name: "Maximum Median" },
                    { rating: 1500, id: "165B", name: "Burning Midnight Oil" },
                    { rating: 1500, id: "812C", name: "Sagheer and Nubian Market" },
                    { rating: 1600, id: "1223C", name: "Save the Nature" },
                    { rating: 1700, id: "460C", name: "Present" }
                ]
            },
            {
                name: "Ternary Search",
                tags: [{ label: "ternary search", url: "https://codeforces.com/problemset?tags=ternary+search" }],
                note: "Rare tag. Learn the idea, then use tag filter.",
                problems: [
                    { rating: 2200, id: "939E", name: "Maximize!" }
                ]
            },
            {
                name: "Divide and Conquer / Meet in the Middle",
                tags: [
                    { label: "divide and conquer", url: "https://codeforces.com/problemset?tags=divide+and+conquer" },
                    { label: "meet-in-the-middle", url: "https://codeforces.com/problemset?tags=meet-in-the-middle" }
                ],
                note: "Filter 1500–2000 on Codeforces and sort by solved count.",
                problems: []
            },
            {
                name: "Constructive Algorithms",
                tags: [{ label: "constructive algorithms", url: "https://codeforces.com/problemset?tags=constructive+algorithms" }],
                problems: [
                    { rating: 800, id: "1454A", name: "Special Permutation" },
                    { rating: 1000, id: "1342B", name: "Binary Period" },
                    { rating: 1200, id: "1352B", name: "Same Parity Summands" },
                    { rating: 1300, id: "1294C", name: "Product of Three Numbers" },
                    { rating: 1300, id: "1328B", name: "K-th Beautiful String" },
                    { rating: 1500, id: "1352G", name: "Special Permutation" },
                    { rating: 1500, id: "1399D", name: "Binary String To Subsequences" },
                    { rating: 1700, id: "1325D", name: "Ehab the Xorcist" }
                ]
            },
            {
                name: "Bitmasks",
                tags: [{ label: "bitmasks", url: "https://codeforces.com/problemset?tags=bitmasks" }],
                note: "Also practice bitmask DP after you learn DP.",
                problems: [
                    { rating: 1000, id: "579A", name: "Raising Bacteria" },
                    { rating: 1600, id: "1362C", name: "Johnny and Another Rating Drop" },
                    { rating: 1700, id: "1325D", name: "Ehab the Xorcist" }
                ]
            },
            {
                name: "DP",
                tags: [{ label: "dp", url: "https://codeforces.com/problemset?tags=dp" }],
                note: "Biggest topic: after these, grind the tag filter 1200–1800.",
                problems: [
                    { rating: 1100, id: "1472C", name: "Long Jumps" },
                    { rating: 1300, id: "189A", name: "Cut Ribbon" },
                    { rating: 1400, id: "698A", name: "Vacations" },
                    { rating: 1500, id: "455A", name: "Boredom" },
                    { rating: 1600, id: "429B", name: "Working out" },
                    { rating: 1700, id: "706C", name: "Hard problem" },
                    { rating: 1900, id: "1155D", name: "Beautiful Array" }
                ]
            }
        ]
    },
    {
        category: "Data Structures",
        topics: [
            {
                name: "Data Structures",
                tags: [{ label: "data structures", url: "https://codeforces.com/problemset?tags=data+structures" }],
                problems: [
                    { rating: 1100, id: "313B", name: "Ilya and Queries", note: "prefix sums" },
                    { rating: 1100, id: "368B", name: "Sereja and Suffixes", note: "set / counting" },
                    { rating: 1400, id: "295A", name: "Greg and Array", note: "difference array" },
                    { rating: 1800, id: "652D", name: "Nested Segments", note: "BIT" },
                    { rating: 2000, id: "5C", name: "Longest Regular Bracket Sequence", note: "stack" },
                    { rating: 2000, id: "380C", name: "Sereja and Brackets", note: "segment tree" }
                ]
            },
            {
                name: "DSU",
                tags: [{ label: "dsu", url: "https://codeforces.com/problemset?tags=dsu" }],
                problems: [
                    { rating: 1400, id: "277A", name: "Learning Languages" },
                    { rating: 1500, id: "977E", name: "Cyclic Components" },
                    { rating: 1700, id: "1209D", name: "Cow and Snacks" },
                    { rating: 1900, id: "25D", name: "Roads not only in Berland" }
                ]
            },
            {
                name: "Hashing",
                tags: [{ label: "hashing", url: "https://codeforces.com/problemset?tags=hashing" }],
                note: "Use tag filter for more.",
                problems: [
                    { rating: 1700, id: "126B", name: "Password" }
                ]
            },
            {
                name: "Expression Parsing",
                tags: [{ label: "expression parsing", url: "https://codeforces.com/problemset?tags=expression+parsing" }],
                note: "Rare tag. Use tag filter and pick 3–5.",
                problems: []
            },
            {
                name: "Matrices",
                tags: [{ label: "matrices", url: "https://codeforces.com/problemset?tags=matrices" }],
                problems: [
                    { rating: 1300, id: "450B", name: "Jzzhu and Sequences", note: "matrix expo / recurrence" }
                ]
            }
        ]
    },
    {
        category: "Graphs and Trees",
        topics: [
            {
                name: "Graphs",
                tags: [{ label: "graphs", url: "https://codeforces.com/problemset?tags=graphs" }],
                problems: [
                    { rating: 900, id: "115A", name: "Party" },
                    { rating: 1400, id: "520B", name: "Two Buttons", note: "BFS" },
                    { rating: 1500, id: "580C", name: "Kefa and Park" },
                    { rating: 1500, id: "977E", name: "Cyclic Components" },
                    { rating: 1600, id: "510C", name: "Fox and Names", note: "topological sort" }
                ]
            },
            {
                name: "Trees",
                tags: [{ label: "trees", url: "https://codeforces.com/problemset?tags=trees" }],
                problems: [
                    { rating: 900, id: "115A", name: "Party" },
                    { rating: 1300, id: "429A", name: "Xor-tree" },
                    { rating: 1500, id: "580C", name: "Kefa and Park" },
                    { rating: 1800, id: "161D", name: "Distance in Tree" },
                    { rating: 1800, id: "1092F", name: "Tree with Maximum Cost", note: "rerooting" }
                ]
            },
            {
                name: "DFS and Similar",
                tags: [{ label: "dfs and similar", url: "https://codeforces.com/problemset?tags=dfs+and+similar" }],
                problems: [
                    { rating: 900, id: "115A", name: "Party" },
                    { rating: 1000, id: "1020B", name: "Badge" },
                    { rating: 1300, id: "429A", name: "Xor-tree" },
                    { rating: 1500, id: "580C", name: "Kefa and Park" },
                    { rating: 1600, id: "377A", name: "Maze" }
                ]
            },
            {
                name: "Shortest Paths",
                tags: [{ label: "shortest paths", url: "https://codeforces.com/problemset?tags=shortest+paths" }],
                problems: [
                    { rating: 1900, id: "20C", name: "Dijkstra?" },
                    { rating: 1900, id: "1076D", name: "Edge Deletion" },
                    { rating: 2200, id: "1473E", name: "Minimum Path" }
                ]
            },
            {
                name: "Flows / Graph Matchings / 2-SAT",
                tags: [
                    { label: "flows", url: "https://codeforces.com/problemset?tags=flows" },
                    { label: "graph matchings", url: "https://codeforces.com/problemset?tags=graph+matchings" },
                    { label: "2-sat", url: "https://codeforces.com/problemset?tags=2-sat" }
                ],
                note: "Advanced (learn later): learn theory first (CSES / AtCoder ACL practice), then use tag filter 2000+.",
                problems: []
            }
        ]
    },
    {
        category: "Math",
        topics: [
            {
                name: "Math",
                tags: [{ label: "math", url: "https://codeforces.com/problemset?tags=math" }],
                problems: [
                    { rating: 800, id: "1328A", name: "Divisibility Problem" },
                    { rating: 800, id: "1335A", name: "Candies and Two Sisters" },
                    { rating: 800, id: "1370A", name: "Maximum GCD" },
                    { rating: 900, id: "1475A", name: "Odd Divisor" },
                    { rating: 1000, id: "1A", name: "Theatre Square" },
                    { rating: 1200, id: "1352C", name: "K-th Not Divisible by n" },
                    { rating: 1300, id: "1294C", name: "Product of Three Numbers" },
                    { rating: 1300, id: "1328B", name: "K-th Beautiful String" },
                    { rating: 1600, id: "1342C", name: "Yet Another Counting Problem" }
                ]
            },
            {
                name: "Number Theory",
                tags: [{ label: "number theory", url: "https://codeforces.com/problemset?tags=number+theory" }],
                problems: [
                    { rating: 800, id: "1370A", name: "Maximum GCD" },
                    { rating: 900, id: "26A", name: "Almost Prime" },
                    { rating: 1300, id: "230B", name: "T-primes" },
                    { rating: 1300, id: "1360D", name: "Buying Shovels" },
                    { rating: 1600, id: "1342C", name: "Yet Another Counting Problem" },
                    { rating: 1600, id: "1350C", name: "Orac and LCM" }
                ]
            },
            {
                name: "Combinatorics",
                tags: [{ label: "combinatorics", url: "https://codeforces.com/problemset?tags=combinatorics" }],
                problems: [
                    { rating: 1500, id: "1391C1", name: "Cyclic Permutations" },
                    { rating: 1900, id: "1475E", name: "Advertising Agency" },
                    { rating: 2200, id: "1342E", name: "Placing Rooks" }
                ]
            },
            {
                name: "Probabilities / CRT / FFT / Geometry",
                tags: [
                    { label: "probabilities", url: "https://codeforces.com/problemset?tags=probabilities" },
                    { label: "chinese remainder theorem", url: "https://codeforces.com/problemset?tags=chinese+remainder+theorem" },
                    { label: "fft", url: "https://codeforces.com/problemset?tags=fft" },
                    { label: "geometry", url: "https://codeforces.com/problemset?tags=geometry" }
                ],
                note: "Use tag filter, sorted by rating. FFT and CRT can wait until 1900+.",
                problems: []
            },
            {
                name: "Games",
                tags: [{ label: "games", url: "https://codeforces.com/problemset?tags=games" }],
                note: "Use tag filter 1200–1700 for more; learn Nim and Grundy basics first.",
                problems: [
                    { rating: 1200, id: "1472D", name: "Even-Odd Game" }
                ]
            }
        ]
    },
    {
        category: "Strings",
        topics: [
            {
                name: "Strings",
                tags: [{ label: "strings", url: "https://codeforces.com/problemset?tags=strings" }],
                problems: [
                    { rating: 800, id: "112A", name: "Petya and Strings" },
                    { rating: 800, id: "1367A", name: "Short Substrings" },
                    { rating: 1000, id: "118A", name: "String Task" },
                    { rating: 1000, id: "1342B", name: "Binary Period" },
                    { rating: 1500, id: "550A", name: "Two Substrings" },
                    { rating: 1500, id: "1360F", name: "Spy-string" },
                    { rating: 1700, id: "126B", name: "Password", note: "prefix function" }
                ]
            },
            {
                name: "String Suffix Structures",
                tags: [{ label: "string suffix structures", url: "https://codeforces.com/problemset?tags=string+suffix+structures" }],
                note: "Advanced: learn suffix array / automaton later, then filter 2000+.",
                problems: []
            }
        ]
    },
    {
        category: "Misc",
        topics: [
            {
                name: "Interactive",
                tags: [{ label: "interactive", url: "https://codeforces.com/problemset?tags=interactive" }],
                note: "Read the interactive problem rules first: always flush output.",
                problems: [
                    { rating: 1500, id: "1167B", name: "Lost Numbers" },
                    { rating: 1900, id: "1103B", name: "Game with modulo" }
                ]
            },
            {
                name: "Schedules",
                tags: [{ label: "schedules", url: "https://codeforces.com/problemset?tags=schedules" }],
                note: "Very rare tag. Use tag filter if you want to practice it.",
                problems: []
            }
        ]
    }
];

let doneSet = loadDoneSet();
let activeCategory = "all";
let activeStatus = "all";
let activeRating = "all";
let searchQuery = "";
const collapsedTopics = new Set();

function loadDoneSet() {
    try {
        const raw = localStorage.getItem(SHEET_STORAGE_KEY);
        return new Set(raw ? JSON.parse(raw) : []);
    } catch (e) {
        return new Set();
    }
}

function saveDoneSet() {
    try {
        localStorage.setItem(SHEET_STORAGE_KEY, JSON.stringify([...doneSet]));
    } catch (e) { }
}

function escHtml(s) {
    return String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[m]));
}

function problemUrl(id) {
    const m = String(id).match(/^(\d+)([A-Z]\d*)$/i);
    if (!m) return `https://codeforces.com/problemset`;
    return `https://codeforces.com/problemset/problem/${m[1]}/${m[2].toUpperCase()}`;
}

function ratingClass(r) {
    if (r < 900) return "r-gray";
    if (r < 1200) return "r-green";
    if (r < 1400) return "r-cyan";
    if (r < 1600) return "r-blue";
    if (r < 1900) return "r-purple";
    if (r < 2100) return "r-orange";
    return "r-red";
}

function matchesRating(r) {
    if (activeRating === "all") return true;
    if (activeRating === "800-1100") return r >= 800 && r <= 1100;
    if (activeRating === "1200-1500") return r >= 1200 && r <= 1500;
    if (activeRating === "1600+") return r >= 1600;
    return true;
}

function toggleProblemDone(id) {
    if (doneSet.has(id)) doneSet.delete(id);
    else doneSet.add(id);
    saveDoneSet();
    renderSheet();
}

function toggleTopicCollapse(topicKey) {
    if (collapsedTopics.has(topicKey)) collapsedTopics.delete(topicKey);
    else collapsedTopics.add(topicKey);
    renderSheet();
}

function updateStats() {
    let totalTopics = 0;
    const uniqueProblems = new Set();
    const uniqueSolved = new Set();

    for (const cat of SHEET_DATA) {
        totalTopics += cat.topics.length;
        for (const t of cat.topics) {
            for (const p of t.problems) {
                uniqueProblems.add(p.id);
                if (doneSet.has(p.id)) uniqueSolved.add(p.id);
            }
        }
    }

    const total = uniqueProblems.size;
    const solved = uniqueSolved.size;
    const pct = total ? Math.round((solved / total) * 100) : 0;

    document.getElementById("statTopics").textContent = totalTopics;
    document.getElementById("statProblems").textContent = total;
    document.getElementById("statSolved").textContent = solved;
    document.getElementById("sheetOverallCount").textContent = `${solved} / ${total}`;
    document.getElementById("sheetOverallPct").textContent = `${pct}%`;
    document.getElementById("sheetOverallFill").style.width = `${pct}%`;
}

function renderCategoryPills() {
    const el = document.getElementById("catFilters");
    const cats = ["all", ...SHEET_DATA.map(c => c.category)];
    el.innerHTML = cats.map(c =>
        `<button type="button" class="filter-pill ${c === activeCategory ? "active" : ""}" data-cat="${escHtml(c)}">${c === "all" ? "All Categories" : escHtml(c)}</button>`
    ).join("");
}

function renderSheet() {
    updateStats();
    const container = document.getElementById("sheetContainer");
    const q = searchQuery.trim().toLowerCase();

    const blocksHtml = SHEET_DATA
        .filter(cat => activeCategory === "all" || cat.category === activeCategory)
        .map(cat => {
            const topicsHtml = cat.topics.map(topic => {
                const topicMatch = !q || topic.name.toLowerCase().includes(q) || cat.category.toLowerCase().includes(q);

                const filteredProblems = topic.problems.filter(p => {
                    const isDone = doneSet.has(p.id);
                    if (activeStatus === "done" && !isDone) return false;
                    if (activeStatus === "todo" && isDone) return false;
                    if (!matchesRating(p.rating)) return false;
                    if (q && !topicMatch) {
                        const hay = `${p.id} ${p.name} ${p.note || ""}`.toLowerCase();
                        if (!hay.includes(q)) return false;
                    }
                    return true;
                });

                // Hide empty topics when filtering/searching unless the topic itself has no problems & no active problem filter
                const hasActiveFilter = activeStatus !== "all" || activeRating !== "all" || Boolean(q);
                if (hasActiveFilter && !filteredProblems.length && !(topicMatch && !topic.problems.length && activeStatus !== "done" && activeRating === "all")) {
                    return "";
                }

                const solvedInTopic = topic.problems.filter(p => doneSet.has(p.id)).length;
                const totalInTopic = topic.problems.length;
                const topicPct = totalInTopic ? Math.round((solvedInTopic / totalInTopic) * 100) : 0;
                const topicKey = `${cat.category}::${topic.name}`;
                const isCollapsed = collapsedTopics.has(topicKey);

                const tagLinksHtml = topic.tags.map(tg =>
                    `<a class="topic-cf-link" href="${escHtml(tg.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${escHtml(tg.label)} &#8599;</a>`
                ).join("");

                const rowsHtml = filteredProblems.map(p => {
                    const isDone = doneSet.has(p.id);
                    const url = problemUrl(p.id);
                    return `<div class="problem-row ${isDone ? "is-done" : ""}">
                        <button type="button" class="prob-check-btn" onclick="toggleProblemDone('${escHtml(p.id)}')" aria-label="Mark ${escHtml(p.id)} as ${isDone ? "incomplete" : "solved"}">${isDone ? "&#10003;" : ""}</button>
                        <div class="prob-id">${escHtml(p.id)}</div>
                        <div class="prob-name-wrap">
                            <a class="prob-link" href="${escHtml(url)}" target="_blank" rel="noopener">${escHtml(p.name)}</a>
                            ${p.note ? `<span class="prob-note-pill">${escHtml(p.note)}</span>` : ""}
                        </div>
                        <span class="rating-badge ${ratingClass(p.rating)}">${p.rating}</span>
                        <a class="prob-solve-btn" href="${escHtml(url)}" target="_blank" rel="noopener">Solve &#8599;</a>
                    </div>`;
                }).join("");

                const guidanceHtml = topic.note
                    ? `<div class="topic-guidance"><span>${escHtml(topic.note)}</span></div>`
                    : "";

                const progressMeta = totalInTopic
                    ? `<span class="topic-sheet-count">${solvedInTopic} / ${totalInTopic}</span>
                       <div class="topic-mini-bar"><div class="topic-mini-fill" style="width:${topicPct}%"></div></div>`
                    : `<span class="topic-sheet-count">Tag guide</span>`;

                return `<article class="topic-card-sheet ${isCollapsed ? "collapsed" : ""}">
                    <div class="topic-sheet-head" onclick="toggleTopicCollapse('${escHtml(topicKey)}')">
                        <div class="topic-sheet-title-wrap">
                            <span class="topic-chevron">&#9662;</span>
                            <span class="topic-sheet-title">${escHtml(topic.name)}</span>
                            ${tagLinksHtml}
                        </div>
                        <div class="topic-sheet-meta">
                            ${progressMeta}
                        </div>
                    </div>
                    <div class="topic-sheet-body">
                        ${rowsHtml}
                        ${guidanceHtml}
                    </div>
                </article>`;
            }).filter(Boolean).join("");

            if (!topicsHtml) return "";
            return `<section class="category-block">
                <div class="category-header">
                    <h2>${escHtml(cat.category)}</h2>
                    <span class="category-count">${cat.topics.length} topic${cat.topics.length === 1 ? "" : "s"}</span>
                </div>
                ${topicsHtml}
            </section>`;
        }).filter(Boolean).join("");

    container.innerHTML = blocksHtml || `<div class="sheet-empty">No problems match your current filters. Try clearing search or rating filters.</div>`;
}

async function syncSheetFromCF() {
    const input = document.getElementById("syncHandle");
    const btn = document.getElementById("syncBtn");
    const msg = document.getElementById("sheetSyncMsg");
    const handle = input.value.trim();

    if (!handle) {
        msg.style.color = "var(--bad)";
        msg.textContent = "Enter a Codeforces handle to sync solved problems.";
        return;
    }

    btn.disabled = true;
    btn.textContent = "Syncing...";
    msg.style.color = "var(--muted)";
    msg.textContent = `Fetching submissions for ${handle}...`;

    try {
        const res = await fetch("https://codeforces.com/api/user.status?handle=" + encodeURIComponent(handle));
        const data = await res.json();
        if (data.status !== "OK") throw new Error(data.comment || "Codeforces API error");

        const acIds = new Set();
        for (const s of data.result) {
            if (s.verdict === "OK" && s.problem && s.problem.contestId && s.problem.index) {
                acIds.add(`${s.problem.contestId}${String(s.problem.index).toUpperCase()}`);
            }
        }

        let newlyMarked = 0;
        for (const cat of SHEET_DATA) {
            for (const t of cat.topics) {
                for (const p of t.problems) {
                    if (acIds.has(p.id.toUpperCase()) && !doneSet.has(p.id)) {
                        doneSet.add(p.id);
                        newlyMarked++;
                    }
                }
            }
        }

        saveDoneSet();
        renderSheet();
        msg.style.color = "var(--good)";
        msg.textContent = `Synced ${handle}: ${newlyMarked} new problem${newlyMarked === 1 ? "" : "s"} marked solved.`;
    } catch (err) {
        msg.style.color = "var(--bad)";
        msg.textContent = "Sync failed: " + err.message;
    } finally {
        btn.disabled = false;
        btn.textContent = "Sync AC";
    }
}

// Event bindings
document.getElementById("catFilters").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-cat]");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderCategoryPills();
    renderSheet();
});

document.getElementById("statusFilters").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-status]");
    if (!btn) return;
    activeStatus = btn.dataset.status;
    document.querySelectorAll("#statusFilters button").forEach(b => b.classList.toggle("active", b === btn));
    renderSheet();
});

document.getElementById("ratingFilters").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-rating]");
    if (!btn) return;
    activeRating = btn.dataset.rating;
    document.querySelectorAll("#ratingFilters button").forEach(b => b.classList.toggle("active", b === btn));
    renderSheet();
});

document.getElementById("sheetSearch").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderSheet();
});

document.getElementById("syncHandle").addEventListener("keydown", (e) => {
    if (e.key === "Enter") syncSheetFromCF();
});

// Initialize
renderCategoryPills();
renderSheet();
