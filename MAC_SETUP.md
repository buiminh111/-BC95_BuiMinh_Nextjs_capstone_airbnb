# Airbnb project on Mac

## Open and run

Open a **new** VS Code terminal using Terminal > New Terminal. New terminals use zsh and automatically load Node. Existing bash terminals may still have the old environment.

```sh
cd "/Users/joeybui/Documents/CODING FULLSTACK/BC95/capstone-airbnb"
nvm use
npm run dev
```

Open the local address printed by Next.js (normally http://localhost:3000). Stop your server with Control+C in that terminal. If port 3000 is occupied, Next.js will print another port.

To open the project from Mac Terminal:

```sh
code "/Users/joeybui/Documents/CODING FULLSTACK/BC95/capstone-airbnb"
```

## Node.js and libraries

Node.js 24.21.0 and npm 11.19.0 are installed through nvm. The default Node major version and this project's `.nvmrc` are both 24.

```sh
node --version
npm --version
nvm use
```

The project uses Next.js 16.2.10, React and React DOM 19.2.4, Axios 1.20.0, Tailwind CSS 4.3.2 with its PostCSS plugin, TypeScript 5.9.3, ESLint 9.39.4 and the matching Next.js ESLint config. Prettier 3.9.10 was added as a pinned development dependency.

These packages are already installed. To restore them on another machine or after removing node_modules, use:

```sh
npm ci
```

This reads package-lock.json and restores the recorded versions, including development dependencies. You don't need separate installation commands for Next.js, Tailwind or Axios, and you don't need global installations of them.

## VS Code extensions and formatting

Installed extensions:

| Extension                                               | Purpose                                      |
| ------------------------------------------------------- | -------------------------------------------- |
| Prettier — Code formatter (`esbenp.prettier-vscode`)    | Format code                                  |
| ESLint (`dbaeumer.vscode-eslint`)                       | Show code problems and apply supported fixes |
| Tailwind CSS IntelliSense (`bradlc.vscode-tailwindcss`) | Complete and preview Tailwind classes        |
| EditorConfig (`EditorConfig.EditorConfig`)              | Consistent indentation and line endings      |

Workspace settings select Prettier for formatting on save, apply supported ESLint fixes on explicit saves, enable suggestions in Tailwind class strings, and use the project's TypeScript installation. JavaScript, TypeScript, Git and Emmet support are built into VS Code.

- Save and format: Command+S.
- Format the current file manually: Shift+Option+F.
- Open the command palette: Command+Shift+P.
- Check formatting without changing files: `npm run format:check`.
- Format the entire project: `npm run format` (this rewrites files; review the changes afterward).

The previously installed Prettier ESLint extension is still installed. This workspace uses the official Prettier extension as its default formatter.

## GitHub

Existing remote:

https://github.com/buiminh111/-BC95_BuiMinh_Nextjs_capstone_airbnb.git

The current main branch tracks origin/main. This repo's commit identity is `buiminh111 <buiminh111@gmail.com>`.

```sh
git remote -v
git status
git config --get user.name
git config --get user.email
```

Your Git name and email identify commits; they do not authenticate GitHub access. VS Code's Accounts menu currently shows `buiminh111 (GitHub)`. GitHub authentication is built into VS Code, and Git sign-in support is enabled for newly created integrated terminals.

In a **new VS Code terminal**, verify authentication without uploading commits:

```sh
git push --dry-run origin main
```

If prompted, complete the GitHub browser sign-in and return to VS Code. `Everything up-to-date` or a successful dry-run summary confirms the check. A separate Mac Terminal can require its own credential setup even when VS Code is signed in. Do not enter your GitHub account password at Git's password prompt.

No commits were created or pushed during this setup. Review your existing changes in Source Control before publishing them.

Official guidance: [GitHub in VS Code](https://code.visualstudio.com/docs/sourcecontrol/github).

## Checks and API configuration

- TypeScript checking passed.
- The production build (`npm run build`) passed.
- The development homepage returned HTTP 200; all 18 referenced JavaScript/CSS assets loaded.
- Generated Windows/Next.js caches were moved to `/private/tmp/airbnb-windows-cache-s1ypx2in` and rebuilt for Mac. The old Windows output folder no longer reappears.
- Prettier configuration and formatting were verified.
- `npm run lint` reports 3 existing errors and 5 warnings. The errors are two plain `<a>` links to `/` in Header.tsx and synchronous state updates inside the AuthContext effect. These need code changes; they are not missing installations.
- `.env` already contains NEXT_PUBLIC_API_URL and NEXT_PUBLIC_TOKEN_CYBERSOFT and is ignored by Git. A credentialed backend request has not been verified.

Useful checks:

```sh
npm run lint
npm exec tsc -- --noEmit
npm run build
```
