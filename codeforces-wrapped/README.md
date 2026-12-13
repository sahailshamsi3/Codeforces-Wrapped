# Codeforces Wrapped

Open `index.html` in a browser (no build step needed).

```
codeforces-wrapped/
├── index.html              # page structure only
├── css/
│   ├── base.css            # variables, reset, background, header
│   ├── components.css      # buttons, inputs, search panel, loader, top bar
│   └── cards.css           # story/dashboard cards, charts, heatmap, lists
└── js/                     # plain scripts, loaded in this order
    ├── config.js           # constants + shared state
    ├── utils.js            # helpers, theming, small UI toggles
    ├── api.js              # Codeforces API calls + getWrap() flow
    ├── analysis.js         # tag/problem stats, persona, user summary
    ├── recommendations.js  # "Try These Next" practice plan
    ├── cards.js            # builds all card data (buildExperience)
    ├── render.js           # card rendering, view modes, animations, confetti
    ├── poster.js           # PNG poster + share link
    └── main.js             # event listeners + startup
```
