This is the source code for my portfolio website.

Visit it [here](https://rohan-jain.com)!

## Releasing

Production (rohan-jain.com) deploys only from release tags. Merging to `master` gives a Vercel preview and nothing else.

To release, make sure `master` has what you want live, then tag it and push the tag:

```sh
git checkout master && git pull
git tag v1.2.3
git push origin v1.2.3
```

The `Release` workflow (`.github/workflows/release.yml`) builds that exact commit with the Vercel CLI and deploys it to production. It refuses to deploy a tag whose commit is not on `master`. The tag, commit and deployment URL appear in the run summary, and each release is listed under Production on the repo's Deployments page.

To roll back, re-run the workflow run of an older tag in the Actions tab, or promote an older deployment in the Vercel dashboard.

One-time setup: create a Vercel token, run `vercel link` locally to get the org and project IDs from `.vercel/project.json`, and add the repository secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`. The workflow fails early with a clear message if any are missing.
