# Daniel Obioha | Project management and data

This static portfolio presents ten case studies across four disciplines. [CONTENT.md](CONTENT.md) contains the five-section homepage flow, [design review](CONTENT.md#design-review), project evidence, contact details and [index of all 28 public repositories](CONTENT.md#repository-index).

## Preview and share

Open [public/index.html](public/index.html) in a browser. The fonts, portrait, dashboard images and scripts are local. The site needs no package installation, API keys or database.

Select **All** to browse every case study or choose a discipline. Open a case study and copy the published URL to share it. Project links use `#project/[id]`, where `[id]` is the project identifier. The browser reads this part of the URL, so Vercel needs no separate routing rule.

## Edit

- Update the homepage copy, work history, skills and contact links in `public/index.html`. **My experience** leads to the work history in About Me. The contact panel uses Daniel’s GitHub and LinkedIn profiles.
- Edit project descriptions, findings and visualisations in `public/work.js`. Keep each project’s identifier stable so previously shared URLs still work.
- Adjust the colour themes, grid, typography and responsive layout in `public/style.css`. The portrait and five dashboard images are in `public/assets/`.

## Fonts

Both typefaces use the SIL Open Font License. Keep the licence files with the fonts when distributing the site.

| Use | Font source | Files in `public/assets/` |
| --- | --- | --- |
| Headings | [Bricolage Grotesque](https://github.com/google/fonts/tree/main/ofl/bricolagegrotesque) | `bricolage.ttf`, `bricolage-OFL.txt` |
| Body text | [Instrument Sans](https://github.com/google/fonts/tree/main/ofl/instrumentsans) | `instrument.ttf`, `instrument-OFL.txt` |

## Deploy to Vercel

1. Unzip the project. Use the directory containing `vercel.json` as the project root.
2. Import that directory from a Git repository into Vercel. Select **Other** for the framework and leave the build command empty. The configuration points Vercel to `public`.
3. Check the preview on a phone and desktop. Try each filter, open the full-size dashboards and verify the contact links. Review the layout and personal details against your final brief.

See [Vercel’s static build settings](https://vercel.com/docs/builds/configure-a-build#skip-build-step) and [output directory settings](https://vercel.com/docs/project-configuration/vercel-json#outputdirectory).

## Checks

Run `node check.cjs` from the project root for offline checks. In a browser, test both themes, the mobile menu, the four category filters and **All**. Open a shared case-study URL in a new tab, enlarge a dashboard and return to the project list.
