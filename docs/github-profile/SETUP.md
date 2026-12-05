# Enable the GitHub profile README

This repository cannot create repositories with the current integration token, so this part needs one manual step from the account owner.

1. Create a **public** repository named exactly `mdimtiaz2651-prog`.
2. Add a `README.md` at its root using the content in [README.md](README.md).
3. Commit it. GitHub shows that README on the profile page automatically.
4. Pin these repositories on the profile: `portfolio`, `assignment`.
5. Set the profile bio to: `Full-stack developer · Laravel, Vue & MySQL · Dhaka, Bangladesh`.
6. Set the profile website to: `https://mdimtiaz2651-prog.github.io/portfolio/`.

## Repository metadata

**portfolio**

- Description: `Portfolio of Md. Imtiaz — Laravel APIs, Vue interfaces and selected product case studies.`
- Website: `https://mdimtiaz2651-prog.github.io/portfolio/`
- Topics: `portfolio`, `vue`, `vite`, `laravel`, `frontend`, `case-study`

**assignment**

- Description: `Laravel 12 + Vue 3 builds: Lumen Store ecommerce and Fieldnotes PhD research tracker.`
- Website: live Lumen Store URL
- Topics: `laravel`, `php`, `vue`, `mysql`, `sanctum`, `rest-api`, `ecommerce`, `otp`

## GitHub Pages

The static portfolio is built into the `gh-pages` branch by:

```bash
GITHUB_PAGES=true npm run build
```

Pages is already enabled with **Deploy from a branch → `gh-pages` → `/ (root)`**. The live URL is https://mdimtiaz2651-prog.github.io/portfolio/
