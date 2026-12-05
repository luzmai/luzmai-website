---
description: TypeScript, Astro components, imports, and scope discipline
globs: ["src/**", "scripts/**", "*.ts", "*.mjs"]
---

# Code quality

## TypeScript strict

- The project extends `astro/tsconfigs/strict`. No `any`. No `as` unless a library's types leave no other way; then a comment says why.
- Props of an Astro component are an `interface Props` (or `type Props`) in its frontmatter. Types live above the code that uses them, in the file that owns them.
- Derive types from their source (`z.infer`, `astro:content` collections, `typeof` a dictionary) instead of writing a second copy.

## Astro

- Astro components first. A component is server-rendered HTML and CSS; behavior is a small `<script>` in that component, and CSS first where CSS can do it.
- No UI framework island unless an issue names it.
- Pages compose components; they do not hold logic. Data a page needs (copy, plans, links) comes from one module, not from literals scattered across components.
- Content that changes without code (copy, plan facts, credits) lives in data files or content collections, not in markup.

## No helpers for one-time use

Do not extract a function or a component unless it is used in at least two places, or a shared component the design names. Three similar lines are better than a premature abstraction.

## Scope discipline

Do not add features, refactoring, or "improvements" beyond what the issue asks. A fix does not clean up the code around it.

## Imports

- Relative imports inside `src/` until the project defines a path alias; then use the alias everywhere.
- No barrel file that re-exports a folder.

## Errors

The site has no runtime server. A build-time failure (a missing asset, a missing translation key, a broken link) fails the build loudly. Do not swallow it with a fallback.

## Comments

Do not explain what self-evident code does. Comment only the non-obvious why.
