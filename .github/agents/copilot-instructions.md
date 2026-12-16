# bio Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-02-28

## Active Technologies
- N/A — static files only; content in `content/_index.md` (Markdown, parsed by `layouts/partials/cv/`), configuration in `config.toml` (001-initial-bio-setup)

- Hugo Extended v0.157.0 (latest stable) + Go templates + YAML data files + almeida-cv theme (commit `7bf8228` from `ineesalmeida/almeida-cv`), GitHub Actions (`actions/checkout`, `peaceiris/actions-hugo`, `actions/upload-pages-artifact`, `actions/deploy-pages`) (001-initial-bio-setup)

## Project Structure

```text
src/
tests/
```

## Commands

# Add commands for Hugo Extended v0.157.0 (latest stable) + Go templates + YAML data files

## Code Style

Hugo Extended v0.157.0 (latest stable) + Go templates + YAML data files: Follow standard conventions

## Recent Changes
- 001-initial-bio-setup: Added Hugo Extended v0.157.0 (latest stable) + Go templates + YAML data files + almeida-cv theme (commit `7bf8228` from `ineesalmeida/almeida-cv`), GitHub Actions (`actions/checkout`, `peaceiris/actions-hugo`, `actions/upload-pages-artifact`, `actions/deploy-pages`)

- 001-initial-bio-setup: Added Hugo Extended v0.157.0 (latest stable) + Go templates + YAML data files + almeida-cv theme (commit `7bf8228` from `ineesalmeida/almeida-cv`), GitHub Actions (`actions/checkout`, `peaceiris/actions-hugo`, `actions/upload-pages-artifact`, `actions/deploy-pages`)

<!-- MANUAL ADDITIONS START -->
CV content is Markdown in `content/_index.md`, not YAML. Format rules are in `README.md`. Parser tests: `tests/content` plus the "Check the markdown parser" step in `.github/workflows/ci.yml`.
<!-- MANUAL ADDITIONS END -->
