# Envy UI v2

A token-first design system experiment: one source of design decisions that drives React components, Web Components, Storybook and Figma Variables from the same data.

> **Status:** personal research project, actively evolving. APIs and token names may change.

## What this project explores

- **Layered token architecture.** Primitives → context semantics → component contracts, authored in [DTCG](https://www.designtokens.org/) JSON and built with Style Dictionary.
- **Context "islands".** Several UI contexts (`app`, `website`, `report`) can live on the same page, nest inside each other and switch themes independently through `data-eui-context` / `data-eui-theme` attributes.
- **Renderer-agnostic component contracts.** Components are described by token contracts first; React (on top of [React Aria](https://react-spectrum.adobe.com/react-aria/)) and Web Components are renderers of the same contract.
- **Design ↔ code sync.** A Figma plugin and scripts generate Figma Variables from the same token source.
- **Accessibility by architecture.** Focus-ring geometry, contrast policy and theme switching are defined as system rules, not per-component fixes.
- **Documentation as a system.** 50+ Architecture Decision Records, architecture rules and workflows, rendered inside Storybook and structured so AI coding agents can consume them as well as people.

## Repository map

| Path | What's inside |
| --- | --- |
| `tokens/` | DTCG token sources: primitives, contexts, themes, component contracts |
| `style-dictionary/` | Build configuration for CSS, Storybook, Figma and canonical outputs |
| `generated/` | Build output (CSS variables, Figma JSON) |
| `src/ui/` | Component CSS (structure + token bindings) |
| `packages/tsx/` | React components built on React Aria |
| `packages/web-components/` | Framework-agnostic Web Components layer |
| `stories/` | Storybook stories and documentation pages |
| `figma-plugin/` | Figma plugin that imports tokens as Variables |
| `apps/dev-app/` | Sandbox app (Vite + GraphQL/SQLite) for testing components in context |
| `docs/adr/` | Architecture Decision Records |
| `docs/architecture/` | Architecture rules and references |
| `docs/workflows/` | How-to workflows (tokens, Storybook, Figma, ADRs, dependencies) |
| `scripts/` | Token, docs and validation tooling |

## Getting started

Requires Node.js (see `.nvmrc`).

```bash
npm install
npm run tokens:build      # build tokens
npm run storybook         # Storybook on http://localhost:6006
```

Other useful commands:

```bash
npm run storybook:build   # static Storybook build
npm run dev:app           # sandbox app
npm run figma:build       # build the Figma plugin
npm run adr:validate      # validate ADRs
npx vitest run            # unit tests (Vitest)
```

## Where to start reading

1. [`docs/adr/`](docs/adr/): the decision log, from the React Aria choice (ADR-0001) to the canonical token architecture (ADR-0037) and later accessibility and agent-readiness work.
2. [`docs/architecture/ARCH-tokens-003-token-architecture.md`](docs/architecture/ARCH-tokens-003-token-architecture.md): how the token layers fit together.
3. [`WORKFLOW_MANIFEST.md`](WORKFLOW_MANIFEST.md): project conventions and how work is organized.

## Tech stack

TypeScript · React 19 · React Aria · Web Components · Style Dictionary 5 · DTCG · Storybook 10 · Vite · Vitest · Figma Plugin API
