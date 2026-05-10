# AGENTS.md
<!-- agents-md-version: 1 -->

## CRITICAL

- MUST: Use npm because `package-lock.json` is present.
- MUST: Run `npm run lint` before commit.
- MUST: Add a `package.json` test script before treating `components/__tests__` as runnable CI coverage. <!-- REVIEW: no test script is defined in package.json -->
- MUST: Use `npm install <package>` or `npm uninstall <package>` to change dependencies; do not edit `package.json` or `package-lock.json` by hand.
- NEVER: Use yarn, pnpm, or bun for JavaScript dependencies in this repo.
- NEVER: Run `npm run reset-project` unless the user explicitly asks; it moves or deletes `app`, `components`, `hooks`, `constants`, and `scripts`.
- NEVER: Commit local env files matching `.env*.local`, private keys, certificates, or mobile signing files.
- NEVER: Edit generated outputs in `.expo/`, `dist/`, `web-build/`, `node_modules/`, or `android/.gradle/`.
- NEVER: Force push (`git push --force`, `git push -f`) to shared branches.
- NEVER: Skip hooks with `--no-verify`.
- PREFER: Built-in file reader, editor, glob, and grep tools over shell equivalents (`cat`, `sed`, `find`, `grep`).
- ON FAIL: Read the full error output before retry. Check Env for missing Node/npm or Expo dependencies.
- ON FAIL (lint): Fix reported files manually, then re-run `npm run lint`.
- ON FAIL (test): No project test command exists; inspect `components/__tests__` and add the missing runner/script first.

## Domain & Context

- Goal: StarApp is an Expo React Native app for tracking exercises, earned stars, rewards, and star-spend history.
- Type: Application.
- License: MIT.
- Key Terms:
  - `stars`: In-app balance earned from exercises and spent on rewards.
  - `history`: SQLite records of `EARN` and `SPEND` events.
  - `StitchTheme`: Shared color, typography, spacing, and radius tokens in `constants/StitchTheme.ts`.

## Data & State

- Source of Truth: `services/database.ts`.
- Database: SQLite database `starapp.db` via `expo-sqlite`.
- Schema: Inline migrations in `initDatabase()` create `exercises`, `rewards`, `history`, and `user_stats`.
- Migrations: `PRAGMA user_version` gates schema changes in `services/database.ts`.
- Transactions: `addHistoryEntry()` writes `history` and updates `user_stats.current_stars` in one transaction.

## Execution Context

- Run on: Host.
- Prefix: N/A.
- Platforms: Expo development server, Android native project in `android/`, iOS via generated/native Expo workflow.
- Deploys to: Not detected.

## Commands

```bash
# install
npm install                         # ON FAIL: delete node_modules only after confirming dependency corruption, then rerun npm install
# lint
npm run lint                        # ON FAIL: fix reported files manually, then rerun npm run lint
# start
npm run start
# web
npm run web
# android
npm run android                     # ON FAIL: verify Android SDK/emulator and Expo development build output
# ios
npm run ios                         # ON FAIL: verify macOS/Xcode simulator availability and Expo output
# reset starter project
npm run reset-project               # ON FAIL: inspect script output; do not retry until moved/deleted paths are understood
```

## Structure

```text
app/                 # Expo Router screens
app/(tabs)/          # Tab route screens
assets/images/       # App image assets
components/          # Reusable UI components
components/__tests__/ # Component test files
components/ui/       # Low-level UI helpers
constants/           # Theme constants
hooks/               # React hooks
services/            # SQLite data layer
scripts/             # Maintenance scripts
android/             # Native Android project
.expo/               # Expo generated state (generated -- do not edit)
dist/                # Web build output (generated -- do not edit)
web-build/           # Web build output (generated -- do not edit)
node_modules/        # npm dependencies (generated -- do not edit)
```

## Patterns

- **Module:** TypeScript/TSX source uses ESM imports and exports; `eslint.config.js` and `scripts/reset-project.js` use CommonJS.
- **Async:** Use `async`/`await` for database and UI loading code. Promise chaining exists in `app/_layout.tsx`; prefer `async`/`await` for new async flows.
- **Naming:** Screen and hook files use kebab-case or Expo route names; exported React components use PascalCase; functions use camelCase.
- **Routing:** Add screens under `app/`; tabs live under `app/(tabs)/` and are registered in `app/(tabs)/_layout.tsx`.
- **Imports:** Use the `@/` path alias from `tsconfig.json` for repo-root imports instead of deep relative paths across directories.
- **Theme:** Use `constants/StitchTheme.ts` tokens for StarApp UI; legacy starter theme values remain in `constants/theme.ts`.
- **State:** Keep SQLite access inside `services/database.ts`; UI screens should call exported service functions instead of embedding SQL.
- **Accessibility:** Touchable card components include explicit `accessibilityRole` and `accessibilityLabel` when they represent actions.

## Search

- Exact: `rg "<pattern>" app components constants hooks services scripts`.
- Files: `rg --files -g "!node_modules/**" -g "!.expo/**"`.
- Tests: `rg --files components/__tests__`.

## Testing Strategy

- Runner: Not configured in `package.json`. <!-- REVIEW: component tests import `@testing-library/react-native`, but no top-level test script or direct devDependency is defined -->
- Fixtures: None detected.
- Separation: Component tests live beside components under `components/__tests__/`.
- Coverage: No threshold detected.
- Conventions: Tests use `describe`, `it`, `expect`, and `@testing-library/react-native` render queries.

## Security

- NEVER read/write: `.env`, `.env.*`, `.env*.local`, signing keys, certificates, keystores, provisioning profiles, or private keys.
- NEVER log/commit: star balances tied to identifiable users, mobile signing material, or local SQLite database dumps.
- Secrets via: No secret manager detected; `.gitignore` excludes `.env*.local`, `*.jks`, `*.p8`, `*.p12`, `*.key`, `*.mobileprovision`, and `*.pem`.
- CI secrets: Not detected.

## Env

- Runtime: Node.js version not pinned.
- Package manager: npm with `package-lock.json`.
- Framework: Expo SDK `~54.0.30`, React Native `0.81.5`, React `19.1.0`.
- TypeScript: strict mode enabled through `tsconfig.json`.

```bash
# Local setup
npm install
npm run start
```

## Debugging

- Logs: Use Expo dev server output from `npm run start`; inspect device/emulator logs from the selected Expo target.
- SQLite: Database name is `starapp.db`; schema and migrations are in `services/database.ts`.
- Native Android: Use `npm run android` for Expo-managed native launch; Android project files are under `android/`.

## Git

- Commit: No project-specific commit format detected.
- Hooks: Do not bypass hooks with `--no-verify`.
- PR: Run `npm run lint`; add and run a project test command before relying on existing component tests.

## Tool Preferences

| Task | Prefer | Avoid |
|------|--------|-------|
| Dependencies | `npm install` / `npm uninstall` | Manual `package-lock.json` edits, yarn, pnpm, bun |
| Search | `rg` | `grep`, `find` |
| Source edits | Scoped edits in `app`, `components`, `constants`, `hooks`, `services` | Generated directories |
| Data changes | `services/database.ts` migration via `PRAGMA user_version` | SQL embedded in screen components |
| Native changes | Expo config first, then `android/` when native behavior requires it | Unexplained generated native churn |
