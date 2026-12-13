# Ismail Buwisir · Computing portfolio

A single-page portfolio for my BSc in Computing at Technological University Dublin. It brings together my projects, engineering placement and community work. The layout and styling are custom, with no template or build step.

## Run locally

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [localhost:8000](http://localhost:8000/). Use HTTP because browsers restrict Fetch when opening files directly. The GitHub feed requires internet access. Fonts, icons and Bootstrap are bundled locally.

## Page structure

- The introduction and About section cover my background and interests.
- Education lets visitors switch between four years of sample modules from the [TU Dublin Computing catalogue](https://www.tudublin.ie/study/undergraduate/courses/computing-general-entrytu859/). These are programme examples, not a personal transcript.
- Projects includes the second-year Trolley Management System, a third-year placement contribution, this fourth-year portfolio and Recognition Hub, a personal prototype. The separate GitHub feed displays recent public work.
- Experience, technical skills, achievements and leadership cover Workhuman, ISOC and volunteering.
- Contact offers email, copy and GitHub links. Off screen covers calisthenics and reading.

## Implementation and demonstration

Semantic HTML, custom CSS variables, Bootstrap 5.3.8, vanilla JavaScript, JSON and Fetch. Bootstrap supplies containers, responsive rows and columns, utilities, a collapsible navbar, buttons, cards, badges, table styles and a contact modal. Bootstrap JavaScript handles the menu and modal. Each of the four features below runs independently.

| Feature | How it works | How to demonstrate it |
| --- | --- | --- |
| Theme · interactive | `js/theme.js` starts with the OS preference, then stores a manual override in localStorage. The root theme attribute controls the palette and icon. The button describes its next action. | Switch modes, reload and verify that the selection persists. |
| Filters · interactive | `js/projects.js` matches the selected category to each article’s space-separated tags. It sets hidden, aria-pressed, the live count and the empty state. | Tab to Full-stack and press Space. Switch to Accessibility, then All Projects. The GitHub list stays unchanged. |
| GitHub · dynamic | `js/github.js` fetches public repositories with async/await. It displays up to three recent non-empty, non-fork repositories, uses textContent for external data and builds links from validated names. Local summaries cover known projects without descriptions. | Check the network response, then block the API and reload. The profile link and projects remain usable. Unblock and retry. The feed also handles timeouts, rate limits and empty lists. |
| Education · dynamic | `js/education.js` fetches `data/grades.json` and builds the year selector and a table with a caption and scoped headings. It skips unnamed rows, hides an unused semester column and offers a retry on failure. | Change years and inspect the changing table. Year 3 includes a semester. No personal marks are shipped. |

## Updating content

Edit the text and project articles in `index.html`. Match any new category button’s data-filter to the article’s data-tags. Keep both contact locations in sync. Change the theme variables in `css/style.css`. The navigation highlight, reading line, back-to-top button, clipboard fallback and motion effects live in `js/main.js`.

Each JSON entry has a year number and a modules array. A module has a name, an optional semester, an optional completed flag and a grade. Null means undisclosed. The renderer counts valid percentages from 0 to 100, letter results, Pass/Fail or explicitly completed entries. It shows an unweighted mean only when every counted module has a numeric percentage. It never converts letters to numbers. Keep private marks and test fixtures out of public commits.

## Accessibility and checks

Use Tab and Shift+Tab to reach the skip link, navigation, filters and contact controls. Escape closes the menu or modal. The modal traps focus and returns it to its trigger. There are visible focus outlines, status announcements and reduced-motion styles. Clipboard copying needs HTTPS or localhost. When blocked, the address is selected for manual copying.

Check both colour schemes, narrow and wide layouts, the links, modal, clipboard and loading failures after edits. Automated accessibility scans should be supplemented by keyboard and screen-reader testing.

## GitHub Pages

Set **Settings → Pages → Deploy from a branch → main → / (root)**. Relative URLs support the project path. The empty .nojekyll file keeps the site static. After reviewing changes, stage only intended files, commit and push to main. Check the Pages deployment and reload the published site to confirm that the images, JSON and GitHub feed still work.

## References and assets

- [Bootstrap](https://getbootstrap.com/) and the [Bootstrap Icons GitHub mark](https://icons.getbootstrap.com/icons/github/) under MIT licences.
- [Lucide](https://lucide.dev/) icons in the local SVG sprite. Licence notices are under assets/vendor.
- [Manrope](https://fontsource.org/fonts/manrope) and [Space Grotesk](https://fontsource.org/fonts/space-grotesk) via Fontsource, with OFL notices in assets/fonts.
- [GitHub REST API](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user) for live repository metadata. No credentials are needed.
- The workstation is a custom AI-generated illustration. The project illustrations and monogram are original SVGs. They are illustrative graphics, not application screenshots.
