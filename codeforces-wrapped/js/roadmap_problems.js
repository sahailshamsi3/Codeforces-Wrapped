/* ===== Merged Topic-Wise Problem List for Roadmap ===== */
const ROADMAP_NOTES = [
    "Ratings are approximate (from memory). Verify on the problem page.",
    "A problem can appear under more than one topic when it fits both.",
    "Thin topics (hashing, expression parsing, flows, 2-sat, fft, crt, geometry, suffix structures, schedules): use the tag filter and sort by rating.",
    "Rule: 30-40 min solo, then editorial, then re-solve after 3-5 days."
];

const ROADMAP_SUGGESTED_ORDER = [
    { stage: 1, label: "Stage 1", path: "implementation -> brute force -> sortings -> greedy -> math" },
    { stage: 2, label: "Stage 2", path: "prefix sum -> two pointers -> binary search -> strings -> bitmasks -> constructive" },
    { stage: 3, label: "Stage 3", path: "dp -> stack/queue -> sets/maps -> graphs (bfs/dfs) -> trees -> topo sort" },
    { stage: 4, label: "Stage 4", path: "dsu -> shortest paths -> fenwick -> segment tree" },
    { stage: 5, label: "Stage 5", path: "number theory -> combinatorics -> probability -> games -> D&C / meet in the middle" }
];

const ROADMAP_PROBLEM_LIST = [
    {
        id: "implementation",
        topic: "Implementation",
        cfTag: "implementation",
        tagUrl: "https://codeforces.com/problemset?tags=implementation",
        problems: [
            { rating: 800, id: "4A", name: "Watermelon" },
            { rating: 800, id: "71A", name: "Way Too Long Words" },
            { rating: 800, id: "231A", name: "Team" },
            { rating: 800, id: "282A", name: "Bit++" },
            { rating: 800, id: "266A", name: "Stones on the Table" },
            { rating: 800, id: "677A", name: "Vanya and Fence" },
            { rating: 800, id: "1520A", name: "Do Not Be Distracted!" },
            { rating: 800, id: "59A", name: "Word" },
            { rating: 800, id: "263A", name: "Beautiful Matrix" },
            { rating: 800, id: "339A", name: "Helpful Maths" },
            { rating: 800, id: "144A", name: "Arrival of the General" },
            { rating: 800, id: "427A", name: "Police Recruits" },
            { rating: 900, id: "580A", name: "Kefa and First Steps" },
            { rating: 900, id: "266B", name: "Queue at the School" },
            { rating: 900, id: "1607A", name: "Linear Keyboard" },
            { rating: 900, id: "1742B", name: "Increasing" },
            { rating: 1000, id: "118A", name: "String Task" },
            { rating: 1000, id: "1352D", name: "Alice, Bob and Candies" },
            { rating: 1000, id: "110A", name: "Nearly Lucky Number" },
            { rating: 1000, id: "490A", name: "Team Olympiad" },
            { rating: 1000, id: "148A", name: "Insomnia cure" },
            { rating: 1000, id: "230A", name: "Dragons" },
            { rating: 1100, id: "1409B", name: "Minimum Product" },
            { rating: 1100, id: "339B", name: "Xenia and Ringroad" },
            { rating: 1100, id: "977A", name: "Wrong Subtraction" },
            { rating: 1200, id: "1352C", name: "K-th Not Divisible by n" },
            { rating: 1300, id: "1360E", name: "Polygon" },
            { rating: 1300, id: "469A", name: "I Wanna Be the Guy" }
        ]
    },
    {
        id: "brute-force",
        topic: "Brute Force",
        cfTag: "brute force",
        tagUrl: "https://codeforces.com/problemset?tags=brute+force",
        problems: [
            { rating: 800, id: "546A", name: "Soldier and Bananas" },
            { rating: 800, id: "467A", name: "George and Accommodation" },
            { rating: 800, id: "734A", name: "Anton and Danik" },
            { rating: 900, id: "337A", name: "Puzzles" },
            { rating: 900, id: "791A", name: "Bear and Big Brother" },
            { rating: 900, id: "1154A", name: "Restoring Three Numbers" },
            { rating: 1000, id: "1141A", name: "Game 23" },
            { rating: 1000, id: "155A", name: "I_love_%username%" },
            { rating: 1000, id: "467B", name: "Fedor and New Game" },
            { rating: 1100, id: "732A", name: "Buy a Shovel" },
            { rating: 1100, id: "977B", name: "Two-gram" },
            { rating: 1200, id: "1353C", name: "Board Moves" },
            { rating: 1200, id: "1373B", name: "01 Game" },
            { rating: 1300, id: "492C", name: "Vanya and Exams" },
            { rating: 1400, id: "489B", name: "BerSU Ball" },
            { rating: 1500, id: "1352E", name: "Special Elements" },
            { rating: 1500, id: "550A", name: "Two Substrings" },
            { rating: 1500, id: "1167B", name: "Lost Numbers" }
        ]
    },
    {
        id: "greedy",
        topic: "Greedy",
        cfTag: "greedy",
        tagUrl: "https://codeforces.com/problemset?tags=greedy",
        problems: [
            { rating: 800, id: "1472B", name: "Fair Division" },
            { rating: 800, id: "1399B", name: "Gifts Fixing" },
            { rating: 900, id: "1374B", name: "Multiply by 2, divide by 6" },
            { rating: 900, id: "1343A", name: "Candies" },
            { rating: 900, id: "1391A", name: "Subtle Substring Subtraction" },
            { rating: 1000, id: "1374C", name: "Move Brackets" },
            { rating: 1000, id: "1427A", name: "Avoiding Zero" },
            { rating: 1000, id: "141A", name: "Amusing Joke" },
            { rating: 1000, id: "492A", name: "Vanya and Cubes" },
            { rating: 1100, id: "1360C", name: "Similar Pairs" },
            { rating: 1100, id: "1353B", name: "Two Arrays And Swaps" },
            { rating: 1100, id: "1373A", name: "Donut Shops" },
            { rating: 1200, id: "1409C", name: "Yet Another Array Restoration" },
            { rating: 1200, id: "1399C", name: "Boats Competition" },
            { rating: 1200, id: "1392B", name: "Omkar and Infinity Clock" },
            { rating: 1300, id: "1285B", name: "Just Eat It!" },
            { rating: 1300, id: "1353D", name: "Constructing the Array" },
            { rating: 1400, id: "1409D", name: "Decrease the Sum of Digits" },
            { rating: 1400, id: "1475B", name: "New Year's Number" },
            { rating: 1500, id: "1399D", name: "Binary String To Subsequences" },
            { rating: 1500, id: "1520C", name: "Not Adjacent Matrix" }
        ]
    },
    {
        id: "sortings",
        topic: "Sortings",
        cfTag: "sortings",
        tagUrl: "https://codeforces.com/problemset?tags=sortings",
        problems: [
            { rating: 800, id: "1360B", name: "Honest Coach" },
            { rating: 800, id: "405A", name: "Gravity Flip" },
            { rating: 800, id: "451A", name: "Game With Sticks" },
            { rating: 900, id: "160A", name: "Twins" },
            { rating: 900, id: "34A", name: "Reconnaissance 2" },
            { rating: 900, id: "1607C", name: "Minimum Extraction" },
            { rating: 1000, id: "381A", name: "Sereja and Dima" },
            { rating: 1200, id: "492B", name: "Vanya and Lanterns" },
            { rating: 1200, id: "1472D", name: "Even-Odd Game" },
            { rating: 1200, id: "1311B", name: "WeirdSort" },
            { rating: 1200, id: "1607D", name: "Blue-Red Permutation" },
            { rating: 1300, id: "1296B", name: "Food Buying" },
            { rating: 1400, id: "1367C", name: "Social Distance" },
            { rating: 1500, id: "276C", name: "Little Girl and Maximum Sum" },
            { rating: 1500, id: "1359B", name: "New Theatre Square" },
            { rating: 1700, id: "1000C", name: "Covered Points Count" }
        ]
    },
    {
        id: "two-pointers",
        topic: "Two Pointers / Sliding Window",
        cfTag: "two pointers",
        tagUrl: "https://codeforces.com/problemset?tags=two+pointers",
        problems: [
            { rating: 800, id: "363B", name: "Fence" },
            { rating: 1100, id: "676C", name: "Vasya and String" },
            { rating: 1200, id: "1538C", name: "Number of Pairs" },
            { rating: 1300, id: "1133C", name: "Balanced Team" },
            { rating: 1400, id: "279B", name: "Books" },
            { rating: 1400, id: "1354B", name: "Ternary String" },
            { rating: 1600, id: "616D", name: "Longest k-Good Segment" },
            { rating: 1700, id: "1208B", name: "Uniqueness" },
            { rating: 1700, id: "602B", name: "Approximating a Constant Range" },
            { rating: 1700, id: "1475D", name: "Cleaning the Phone" }
        ]
    },
    {
        id: "binary-search",
        topic: "Binary Search",
        cfTag: "binary search",
        tagUrl: "https://codeforces.com/problemset?tags=binary+search",
        problems: [
            { rating: 1100, id: "706B", name: "Interesting drink" },
            { rating: 1100, id: "371C", name: "Hamburgers" },
            { rating: 1200, id: "474B", name: "Worms" },
            { rating: 1300, id: "1117C", name: "Magic Ship" },
            { rating: 1400, id: "1612C", name: "Chat Ban" },
            { rating: 1400, id: "1201C", name: "Maximum Median" },
            { rating: 1500, id: "165B", name: "Burning Midnight Oil" },
            { rating: 1500, id: "812C", name: "Sagheer and Nubian Market" },
            { rating: 1500, id: "670D1", name: "Magic Powder - 1" },
            { rating: 1600, id: "1223C", name: "Save the Nature" },
            { rating: 1700, id: "460C", name: "Present" }
        ]
    },
    {
        id: "ternary-search",
        topic: "Ternary Search",
        cfTag: "ternary search",
        tagUrl: "https://codeforces.com/problemset?tags=ternary+search",
        problems: [
            { rating: 1600, id: "1355E", name: "Restorer Distance" },
            { rating: 2200, id: "939E", name: "Maximize!" }
        ]
    },
    {
        id: "divide-and-conquer",
        topic: "Divide and Conquer",
        cfTag: "divide and conquer",
        tagUrl: "https://codeforces.com/problemset?tags=divide+and+conquer",
        problems: [
            { rating: 1500, id: "1462E1", name: "Close Tuples (easy version)" },
            { rating: 1600, id: "448C", name: "Painting Fence" }
        ]
    },
    {
        id: "meet-in-the-middle",
        topic: "Meet in the Middle",
        cfTag: "meet-in-the-middle",
        tagUrl: "https://codeforces.com/problemset?tags=meet-in-the-middle",
        problems: [
            { rating: 1600, id: "888E", name: "Maximum Subsequence" },
            { rating: 1700, id: "1006F", name: "Xor-Paths" },
            { rating: 1800, id: "525E", name: "Anya and Cubes" }
        ]
    },
    {
        id: "constructive-algorithms",
        topic: "Constructive Algorithms",
        cfTag: "constructive algorithms",
        tagUrl: "https://codeforces.com/problemset?tags=constructive+algorithms",
        problems: [
            { rating: 800, id: "1454A", name: "Special Permutation" },
            { rating: 800, id: "1368A", name: "C+=" },
            { rating: 900, id: "1333A", name: "Little Artem" },
            { rating: 1000, id: "1342B", name: "Binary Period" },
            { rating: 1000, id: "1332A", name: "Exercising Walk" },
            { rating: 1100, id: "1352A", name: "Sum of Round Numbers" },
            { rating: 1200, id: "1352B", name: "Same Parity Summands" },
            { rating: 1200, id: "1537B", name: "Bad Boy" },
            { rating: 1300, id: "1294C", name: "Product of Three Numbers" },
            { rating: 1300, id: "1328B", name: "K-th Beautiful String" },
            { rating: 1300, id: "1353D", name: "Constructing the Array" },
            { rating: 1400, id: "1367B", name: "Even Array" },
            { rating: 1500, id: "1352G", name: "Special Permutation" },
            { rating: 1500, id: "1399D", name: "Binary String To Subsequences" },
            { rating: 1500, id: "1473B", name: "String LCM" },
            { rating: 1600, id: "1490D", name: "Permutation Transformation" },
            { rating: 1700, id: "1325D", name: "Ehab the Xorcist" },
            { rating: 1700, id: "1512F", name: "Education" }
        ]
    },
    {
        id: "bitmasks",
        topic: "Bitmasks / Bit Manipulation",
        cfTag: "bitmasks",
        tagUrl: "https://codeforces.com/problemset?tags=bitmasks",
        problems: [
            { rating: 1000, id: "579A", name: "Raising Bacteria" },
            { rating: 1200, id: "1420B", name: "Rock and Lever" },
            { rating: 1300, id: "1523B", name: "Lord of the Values" },
            { rating: 1400, id: "1552B", name: "Running for Gold" },
            { rating: 1600, id: "1362C", name: "Johnny and Another Rating Drop" },
            { rating: 1700, id: "1325D", name: "Ehab the Xorcist" }
        ]
    },
    {
        id: "prefix-sum",
        topic: "Prefix Sum / Difference Array",
        cfTag: "implementation",
        tagUrl: "https://codeforces.com/problemset?tags=implementation",
        problems: [
            { rating: 800, id: "363B", name: "Fence" },
            { rating: 900, id: "433B", name: "Kuriyama Mirai's Stones" },
            { rating: 1000, id: "313B", name: "Ilya and Queries" },
            { rating: 1100, id: "466C", name: "Number of Ways" },
            { rating: 1200, id: "816B", name: "Karen and Coffee" },
            { rating: 1300, id: "1006C", name: "Three Parts of the Array" },
            { rating: 1400, id: "295A", name: "Greg and Array" },
            { rating: 1400, id: "433C", name: "Ryouko's Memory Note" },
            { rating: 1500, id: "276C", name: "Little Girl and Maximum Sum" },
            { rating: 1700, id: "1000C", name: "Covered Points Count" }
        ]
    },
    {
        id: "dp",
        topic: "DP",
        cfTag: "dp",
        tagUrl: "https://codeforces.com/problemset?tags=dp",
        problems: [
            { rating: 1000, id: "189A", name: "Cut Ribbon" },
            { rating: 1100, id: "1472C", name: "Long Jumps" },
            { rating: 1100, id: "698A", name: "Vacations" },
            { rating: 1200, id: "474D", name: "Flowers" },
            { rating: 1300, id: "977F", name: "Consecutive Subsequence" },
            { rating: 1400, id: "607A", name: "Chain Reaction" },
            { rating: 1500, id: "455A", name: "Boredom" },
            { rating: 1500, id: "474C", name: "Captain Marmot" },
            { rating: 1500, id: "118D", name: "Caesar's Legions" },
            { rating: 1600, id: "429B", name: "Working out" },
            { rating: 1600, id: "431C", name: "k-Tree" },
            { rating: 1600, id: "607B", name: "Zuma" },
            { rating: 1700, id: "706C", name: "Hard problem" },
            { rating: 1800, id: "1114D", name: "Flood Fill" },
            { rating: 1900, id: "1155D", name: "Beautiful Array" }
        ]
    },
    {
        id: "stack-and-queue",
        topic: "Stack and Queue",
        cfTag: "data structures",
        tagUrl: "https://codeforces.com/problemset?tags=data+structures",
        problems: [
            { rating: 1000, id: "26B", name: "Regular Bracket Sequence" },
            { rating: 1300, id: "1234B1", name: "Social Network (easy version)" },
            { rating: 1400, id: "5C", name: "Longest Regular Bracket Sequence" },
            { rating: 1500, id: "1095E", name: "Almost Regular Bracket Sequence" }
        ]
    },
    {
        id: "sets-and-maps",
        topic: "Sets and Maps",
        cfTag: "data structures",
        tagUrl: "https://codeforces.com/problemset?tags=data+structures",
        problems: [
            { rating: 800, id: "443A", name: "Anton and Letters" },
            { rating: 900, id: "978A", name: "Remove Duplicates" },
            { rating: 1000, id: "4C", name: "Registration System" },
            { rating: 1100, id: "368B", name: "Sereja and Suffixes" },
            { rating: 1300, id: "1352F", name: "Binary String Reconstruction" },
            { rating: 1400, id: "978C", name: "Letters" },
            { rating: 1500, id: "1077C", name: "Good Array" },
            { rating: 1600, id: "1520D", name: "Same Differences" }
        ]
    },
    {
        id: "fenwick-tree",
        topic: "Fenwick Tree (BIT)",
        cfTag: "data structures",
        tagUrl: "https://codeforces.com/problemset?tags=data+structures",
        problems: [
            { rating: 1400, id: "459D", name: "Pashmak and Parmida's Problem" },
            { rating: 1500, id: "1354D", name: "Multiset" },
            { rating: 1800, id: "652D", name: "Nested Segments" },
            { rating: 1800, id: "873E", name: "Awards For Contestants" },
            { rating: 1900, id: "1234D", name: "Distinct Characters Queries" }
        ]
    },
    {
        id: "segment-tree",
        topic: "Segment Tree",
        cfTag: "data structures",
        tagUrl: "https://codeforces.com/problemset?tags=segment+tree",
        problems: [
            { rating: 1500, id: "339D", name: "Xenia and Bit Operations" },
            { rating: 1600, id: "474E", name: "DNA Alignment" },
            { rating: 1700, id: "380C", name: "Sereja and Brackets" },
            { rating: 1800, id: "61E", name: "Enemy is weak" },
            { rating: 1900, id: "1234D", name: "Distinct Characters Queries" },
            { rating: 2000, id: "52C", name: "Circular RMQ" }
        ]
    },
    {
        id: "dsu",
        topic: "DSU",
        cfTag: "dsu",
        tagUrl: "https://codeforces.com/problemset?tags=dsu",
        problems: [
            { rating: 1400, id: "277A", name: "Learning Languages" },
            { rating: 1400, id: "1213G", name: "Path Queries" },
            { rating: 1500, id: "1167C", name: "News Distribution" },
            { rating: 1500, id: "977E", name: "Cyclic Components" },
            { rating: 1600, id: "455C", name: "Civilization" },
            { rating: 1700, id: "1209D", name: "Cow and Snacks" },
            { rating: 1900, id: "25D", name: "Roads not only in Berland" }
        ]
    },
    {
        id: "hashing-matrices",
        topic: "Hashing / Matrices",
        cfTag: "hashing",
        tagUrl: "https://codeforces.com/problemset?tags=hashing",
        problems: [
            { rating: 1300, id: "450B", name: "Jzzhu and Sequences (matrix expo / recurrence)" },
            { rating: 1700, id: "126B", name: "Password" }
        ]
    },
    {
        id: "graphs-bfs-dfs",
        topic: "Graphs: BFS / DFS",
        cfTag: "graphs",
        tagUrl: "https://codeforces.com/problemset?tags=graphs",
        problems: [
            { rating: 900, id: "115A", name: "Party" },
            { rating: 900, id: "520B", name: "Two Buttons" },
            { rating: 1000, id: "1020B", name: "Badge" },
            { rating: 1100, id: "580C", name: "Kefa and Park" },
            { rating: 1300, id: "429A", name: "Xor-tree" },
            { rating: 1300, id: "103B", name: "Cthulhu" },
            { rating: 1400, id: "377A", name: "Maze" },
            { rating: 1500, id: "977E", name: "Cyclic Components" },
            { rating: 1500, id: "1272E", name: "Nearest Opposite Parity" }
        ]
    },
    {
        id: "trees",
        topic: "Trees",
        cfTag: "trees",
        tagUrl: "https://codeforces.com/problemset?tags=trees",
        problems: [
            { rating: 900, id: "115A", name: "Party" },
            { rating: 1100, id: "580C", name: "Kefa and Park" },
            { rating: 1200, id: "1328E", name: "Tree Queries" },
            { rating: 1300, id: "429A", name: "Xor-tree" },
            { rating: 1500, id: "767C", name: "Garland" },
            { rating: 1600, id: "1092F", name: "Tree with Maximum Cost (rerooting)" },
            { rating: 1700, id: "161D", name: "Distance in Tree" },
            { rating: 1800, id: "1118F1", name: "Tree Cutting (Easy Version)" }
        ]
    },
    {
        id: "topological-sort",
        topic: "Topological Sort",
        cfTag: "dfs and similar",
        tagUrl: "https://codeforces.com/problemset?tags=dfs+and+similar",
        problems: [
            { rating: 1400, id: "510C", name: "Fox and Names" },
            { rating: 1500, id: "919D", name: "Substring" },
            { rating: 1600, id: "1385E", name: "Directing Edges" },
            { rating: 1700, id: "825E", name: "Minimal Labels" }
        ]
    },
    {
        id: "shortest-paths",
        topic: "Shortest Paths",
        cfTag: "shortest paths",
        tagUrl: "https://codeforces.com/problemset?tags=shortest+paths",
        problems: [
            { rating: 1500, id: "449B", name: "Jzzhu and Cities" },
            { rating: 1600, id: "545E", name: "Paths and Trees" },
            { rating: 1800, id: "938D", name: "Buy a Ticket" },
            { rating: 1900, id: "20C", name: "Dijkstra?" },
            { rating: 1900, id: "1076D", name: "Edge Deletion" },
            { rating: 2200, id: "1473E", name: "Minimum Path" }
        ]
    },
    {
        id: "math",
        topic: "Math",
        cfTag: "math",
        tagUrl: "https://codeforces.com/problemset?tags=math",
        problems: [
            { rating: 800, id: "1328A", name: "Divisibility Problem" },
            { rating: 800, id: "1335A", name: "Candies and Two Sisters" },
            { rating: 800, id: "1370A", name: "Maximum GCD" },
            { rating: 900, id: "1475A", name: "Odd Divisor" },
            { rating: 1000, id: "1A", name: "Theatre Square" },
            { rating: 1000, id: "1295A", name: "Display The Number" },
            { rating: 1100, id: "1325A", name: "EhAb AnD gCd" },
            { rating: 1200, id: "1352C", name: "K-th Not Divisible by n" },
            { rating: 1200, id: "1366A", name: "Shovels and Swords" },
            { rating: 1300, id: "1294C", name: "Product of Three Numbers" },
            { rating: 1300, id: "1328B", name: "K-th Beautiful String" },
            { rating: 1600, id: "1342C", name: "Yet Another Counting Problem" }
        ]
    },
    {
        id: "number-theory",
        topic: "Number Theory / GCD / LCM",
        cfTag: "number theory",
        tagUrl: "https://codeforces.com/problemset?tags=number+theory",
        problems: [
            { rating: 800, id: "1370A", name: "Maximum GCD" },
            { rating: 900, id: "26A", name: "Almost Prime" },
            { rating: 1000, id: "230B", name: "T-primes" },
            { rating: 1300, id: "1360D", name: "Buying Shovels" },
            { rating: 1400, id: "1512G", name: "Short Task" },
            { rating: 1600, id: "1342C", name: "Yet Another Counting Problem" },
            { rating: 1600, id: "1350C", name: "Orac and LCM" }
        ]
    },
    {
        id: "combinatorics",
        topic: "Combinatorics",
        cfTag: "combinatorics",
        tagUrl: "https://codeforces.com/problemset?tags=combinatorics",
        problems: [
            { rating: 1100, id: "1355C", name: "Count Triangles" },
            { rating: 1500, id: "1391C1", name: "Cyclic Permutations" },
            { rating: 1900, id: "1475E", name: "Advertising Agency" },
            { rating: 2200, id: "1342E", name: "Placing Rooks" }
        ]
    },
    {
        id: "probability",
        topic: "Probability",
        cfTag: "probabilities",
        tagUrl: "https://codeforces.com/problemset?tags=probabilities",
        problems: [
            { rating: 1300, id: "148D", name: "Bag of mice" },
            { rating: 1400, id: "621C", name: "Wet Shark and Flowers" },
            { rating: 1600, id: "1543C", name: "Need for Pink Slips" },
            { rating: 1700, id: "696B", name: "Puzzles" }
        ]
    },
    {
        id: "games",
        topic: "Games",
        cfTag: "games",
        tagUrl: "https://codeforces.com/problemset?tags=games",
        problems: [
            { rating: 1200, id: "1472D", name: "Even-Odd Game" },
            { rating: 1500, id: "1527B1", name: "Palindrome Game (easy version)" },
            { rating: 1600, id: "1527B2", name: "Palindrome Game (hard version)" }
        ]
    },
    {
        id: "strings",
        topic: "Strings",
        cfTag: "strings",
        tagUrl: "https://codeforces.com/problemset?tags=strings",
        problems: [
            { rating: 800, id: "112A", name: "Petya and Strings" },
            { rating: 800, id: "1367A", name: "Short Substrings" },
            { rating: 900, id: "443A", name: "Anton and Letters" },
            { rating: 1000, id: "118A", name: "String Task" },
            { rating: 1000, id: "41A", name: "Translation" },
            { rating: 1000, id: "122A", name: "Lucky Division" },
            { rating: 1000, id: "1342B", name: "Binary Period" },
            { rating: 1100, id: "977B", name: "Two-gram" },
            { rating: 1300, id: "1304B", name: "Longest Palindrome" },
            { rating: 1300, id: "1295B", name: "Infinite Prefixes" },
            { rating: 1500, id: "550A", name: "Two Substrings" },
            { rating: 1500, id: "1360F", name: "Spy-string" }
        ]
    },
    {
        id: "string-matching",
        topic: "String Matching / Prefix Function / Palindromes",
        cfTag: "strings",
        tagUrl: "https://codeforces.com/problemset?tags=strings",
        problems: [
            { rating: 1200, id: "432B", name: "Football Kit" },
            { rating: 1400, id: "471D", name: "MUH and Cube Walls" },
            { rating: 1600, id: "1200E", name: "Compress Words" },
            { rating: 1600, id: "1326D1", name: "Prefix-Suffix Palindrome (Easy Version)" },
            { rating: 1700, id: "126B", name: "Password" },
            { rating: 1700, id: "432D", name: "Prefixes and Suffixes" },
            { rating: 1700, id: "1326D2", name: "Prefix-Suffix Palindrome (Hard Version)" }
        ]
    },
    {
        id: "interactive",
        topic: "Interactive",
        cfTag: "interactive",
        tagUrl: "https://codeforces.com/problemset?tags=interactive",
        problems: [
            { rating: 1500, id: "1167B", name: "Lost Numbers" },
            { rating: 1900, id: "1103B", name: "Game with modulo" }
        ]
    }
];
