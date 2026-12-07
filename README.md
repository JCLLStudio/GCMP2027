# 2027 CHURCH GROWTH
## Interactive Church Leadership Workshop

A modern, reading-based digital workshop for the entire church: pastors, ministry leaders, department heads, workers, and volunteers.

### Learning experience
- 10 original teaching modules, preserving the supplied wording and Taglish voice
- Guided reflection questions with typed responses and selectable answers
- Interactive workshop flow with module-to-module navigation
- Local progress and answer saving on the current browser/device
- Module-level action commitments with owner, target date, and evidence of progress
- Ten printable companion worksheets
- Ten-section 2027 Church Growth Master Plan with module action carry-over
- Master Plan export as TXT and JSON backup
- Responsive desktop, tablet, and mobile layout
- Installable Progressive Web App (PWA) with offline caching

### Project structure
- `index.html` — application shell
- `css/styles.css` — responsive professional interface
- `js/course-content.js` — the ten original teaching modules, workshop questions, and final message, separated from the interface logic
- `js/app.js` — navigation, workshop workflow, local progress, action commitments, and capstone
- `html/module-01.html` through `html/module-10.html` — printable companion worksheets preserving each module's original teaching text, with reflection and action-planning fields
- `manifest.webmanifest` — PWA metadata
- `sw.js` — service worker and offline asset cache
- `assets/icon.svg` — application icon

### Run locally
Open `index.html` in a browser for basic preview. For PWA installation and service-worker features, serve the folder through HTTPS or localhost.

### GitHub Pages
In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. After Pages finishes publishing, open the published URL.

### Important notes
- Learning progress and answers are stored in the browser's local storage. They are not synchronized across devices and may be cleared if browser data is removed.
- No video content is used. The workshop is based on reading, reflection, typing, selecting answers, and completing practical worksheets.
- Numerical goals are planning tools, not a substitute for spiritual maturity, faithful discipleship, pastoral care, or dependence on God.
- Original teaching wording is preserved; additional interface guidance is kept separate from the supplied teaching.

