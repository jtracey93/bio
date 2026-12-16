# bio.jacktracey.co.uk

Personal bio/CV website built with [Hugo](https://gohugo.io/) and the [almeida-cv](https://github.com/ineesalmeida/almeida-cv) theme. Deployed to GitHub Pages at [bio.jacktracey.co.uk](https://bio.jacktracey.co.uk).

## Prerequisites

- **Hugo Extended** v0.157.0+ ([installation guide](https://gohugo.io/installation/))
  - Windows: `winget install Hugo.Hugo.Extended`
  - macOS: `brew install hugo`

Hugo Extended is required for SCSS compilation.

## Local Development

```sh
hugo server
```

Open [http://localhost:1313](http://localhost:1313) to preview the site. Hugo watches for file changes and reloads the browser automatically.

## Editing Content

All content lives in a single Markdown file: `content/_index.md`. Headings pick the section. Tables hold short fields. Bullet lists hold lists. Every text field accepts inline markdown (bold, italic, links) and raw HTML.

Section headings are fixed. An unknown `## Heading` or a missing `# Name` fails the build with a message that lists the valid names. Delete a section (heading included) to hide it. `<!-- comments -->` are stripped and never published.

### Structure

| Section | Markdown | Description |
|---------|----------|-------------|
| Name | `# Jack Tracey` | First and last name (the last word is the surname) |
| Tagline | Plain line under the name | Rendered beneath the name heading. Omit to hide |
| Photo | `![Jack Tracey](/img/avatar.jpg)` | Avatar |
| `## Contact` | Table: Icon, Details | Contact links (right-hand sidebar) |
| `## Profile` | Paragraphs | Professional summary. Raw `<br>` lines work |
| `## Highlights` | `### Title \| icon`, then a paragraph | Key achievements with icons, below the profile |
| `## Experience` | `### Employer \| Place`, `#### Role \| Dates`, bullets, optional `Badges:` line | Work history |
| `## Education` | Table: Course, Institution, Dates, Details | Academic history |
| `## Certifications` | Bullets, plus an optional table: Icon, Link title, URL | Certifications and transcript links (`Diplomas` and `DiplomaLinks` in the old YAML) |
| `## Skills` | `### Group`, then bullets | Skills grouped by category |
| `## Languages` | Table: Language, Level | Language proficiencies |
| `## Interests` | Bullets | Personal interests |
| `## References` | Bullets | Optional |

Rules:

- Text after `|` in a `###` or `####` heading is the extra detail (place, dates or icon).
- Tables are read by column position. The header row is only a label. Write `\|` for a literal pipe.
- Keep each bullet on one line. Nested bullets are flattened.
- Put a blank line before a `Badges:` line, or Markdown treats it as part of the last bullet.
- Text under `## Highlights`, `## Experience` or `## Skills` before the first `###` heading is ignored.

#### Name, tagline and contacts

```markdown
# Jack Tracey

Building Azure Platforms — Engineering, Product, and Community

![Jack Tracey](/img/avatar.jpg)

## Contact

| Icon | Details |
|------|---------|
| envelope | <a href="mailto:you@example.com">you@example.com</a> |
| fab fa-github | <a href="https://github.com/jtracey93" target="_blank">GitHub (jtracey93)</a> |
```

The contact cells use raw `<a>` tags so links can open in a new tab (`target="_blank"`). Plain markdown links work too.

#### Highlights

```markdown
## Highlights

### Short Highlight Title | landmark

A brief description of the achievement or responsibility.
```

Each item renders as an icon + title + description row. Leave the icon off the heading to show no icon.

#### Experience

```markdown
## Experience

### Microsoft | United Kingdom

#### Senior Cloud Solution Architect | Dec 2021 - Present

- First bullet
- Second bullet

Badges: Azure, Terraform, Bicep
```

`Badges:` is a comma-separated list rendered as technology badges under the role.

#### Certifications and transcript links

```markdown
## Certifications

| Icon | Link title | URL |
|------|------------|-----|
| certificate | Microsoft Transcript | https://learn.microsoft.com/... |

- Microsoft Certified: Azure Solutions Architect Expert
```

The table renders as the "Transcripts" link box. The bullets render as the certification list.

### Icons

The site uses **Font Awesome 5.15.3 Free** (loaded via CDN). Icons are used in three places:

| Location | Where you set it | Example |
|----------|------------------|---------|
| Contact links (right-hand sidebar) | First column of the Contact table | `fab fa-github` |
| Highlights section | After the `\|` in each `###` heading | `landmark` |
| Transcript links | First column of the transcript table | `fab fa-superpowers` |

An icon is either a **short name** or a **full class**:

- `landmark` means a solid icon (`fas fa-landmark`). `fa-landmark` also works.
- `fab fa-linkedin-in` is used as written. Use the full class for brand (`fab`) and regular (`far`) icons.

| Prefix | Style | Example |
|--------|-------|---------|
| `fas`  | Solid | `fas fa-envelope` |
| `far`  | Regular (outline) | `far fa-envelope` |
| `fab`  | Brands | `fab fa-linkedin-in` |

Browse the free icons at [fontawesome.com/v5/search?m=free](https://fontawesome.com/v5/search?m=free). Click an icon to see its class name. Brand icons (social media logos, company marks) always use the `fab` prefix.

### Updating the Avatar

Replace `static/img/avatar.jpg` with your photo. The image is referenced by the `![...](/img/avatar.jpg)` line at the top of `content/_index.md`.

### How the content is read

The partials in `layouts/partials/cv/` turn `content/_index.md` into the same data structure the theme used to read from `data/content.yaml`, so the theme partials are unchanged.

| File | Job |
|------|-----|
| `data.html` | Strips `<!-- comments -->`, splits on `##` headings, builds the data for each section, fails the build on an unknown heading or a missing `# Name` |
| `blocks.html` | Splits text on `###` or `####` headings. `Title \| extra` gives the title and the extra detail (place, dates or icon) |
| `table.html` | Reads a markdown table by column position. Returns rendered cells and the raw text (used for URLs) |
| `bullets.html` | Reads `- ` and `* ` bullet lines |
| `icon.html` | Turns `landmark` into `fas fa-landmark`. Values with a space are used as written |

`config.toml` turns off two Goldmark features so the text is published exactly as typed: `typographer` (no curly quotes or dash conversion) and `linkify` (no automatic links, which would nest inside a hand-written `<a>` tag). `unsafe = true` lets raw HTML through.

Not supported (nothing used them): the theme's `Class` on an experience entry and reference `Relation` and `Contacts`.

### Parser check

`tests/content/_index.md` is a fixture with awkward input (escaped pipes, short rows, badges, a transcript table, straight quotes, a raw `<a>` tag). The CI workflow builds it and checks the output. To run the same build locally:

```sh
hugo --minify --contentDir tests/content --destination /tmp/parser-check
```

## Build Validation

```sh
hugo --minify
```

This compiles the site into the `public/` directory. A zero exit code confirms the build is valid.

## Deployment

Deployment is fully automated via GitHub Actions. When a pull request is merged to `main`, the workflow:

1. Checks out the repository
2. Installs Hugo Extended
3. Runs `hugo --minify`
4. Deploys the built site to GitHub Pages

No manual deployment steps are needed. A `workflow_dispatch` trigger is also available for manual re-deployment. Pull requests run a build check and the parser check.

## Export to PDF

Open the site in a browser and press **Ctrl+P** (or **Cmd+P** on macOS) to print. Use "Save as PDF" for a clean, professional CV document. The theme includes a built-in print stylesheet that handles pagination and layout.

The `pages` parameter in `config.toml` controls how many A4 pages the print layout spans. Adjust if content overflows.
