# Working on this repo

rohan-jain.com: a Next.js (pages router) portfolio deployed on Vercel. Read `PRODUCT.md` (who it's for, what's true) and `DESIGN.md` (the design system) before changing copy or design.

## After every push: post the preview link

Vercel builds a preview for every pushed commit. After each push, wait for that commit's deployment to finish and give Rohan the link in your reply, so he doesn't have to dig through GitHub for it. Don't stop at "pushed".

```sh
R=repos/rohanj-02/rohanj-02.github.io; SHA=$(git rev-parse HEAD)
# Repeat every ~10s until state is success (or failure/error, then say the build failed).
ID=$(gh api "$R/deployments?sha=$SHA&per_page=1" --jq '.[0].id')
gh api "$R/deployments/$ID/statuses" --jq '.[0] | "\(.state) \(.environment_url)"'
```

Give the commit's own link (`environment_url`). Also mention the branch link, which always shows the branch's newest push: `https://rohanj-02-git-<branch-slug>-jroha-vercel-projects.vercel.app` (for example `rohanj-02-git-portfolio-redesign-jroha-vercel-projects.vercel.app`; long branch names get shortened, so copy it from the Vercel bot's PR comment if unsure).

## Rules

- `master` is the live site. Don't push to it or merge into it; changes go through PRs that Rohan merges.
- Facts on the site come only from `PRODUCT.md`, `src/data/*.ts`, `src/projects/*.json` or what Rohan tells you. Don't invent results, dates or numbers.
- Experimental work (like the construction crew) goes on its own branch with a PR into `portfolio-redesign`.
- The pre-commit hook runs prettier over the whole repo. Run prettier on the files you changed first, commit, then `git checkout -- .` to throw away the hook's changes to unrelated files.
- Check changes in a real browser at desktop and phone widths before pushing (`npx next build && npx next start`), and stop the server afterwards.
