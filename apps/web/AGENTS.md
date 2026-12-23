# How Dylan wants the site

Carried over from the site's Next.js version, with what changed since.

## Content

- Dylan's resume is the reference for roles, dates and wording. Do not invent facts about their career, and keep outcomes factual rather than promotional.
- The home timeline holds jobs and education only. Writing, projects and photos stay out of it.
- Dates are short, such as `Jan ’22`. The current role ends in the current month, in darker text, and never says "Present". Pages that show it are rendered again each day (`revalidate`).
- The photo section is called Scrapbook. San Francisco is the picture at the top, so it is left out of the strip.

## Layout

- A timeline row has the organisation's logo, then the name and title, then the dates on the right. Logos sit on the page with no box around them. The title is not underlined on hover.
- A role opens over the home page: a dialog on a computer, and a sheet to swipe away on a phone. Its address opened directly shows a full page. Both use `components/work/work-article.tsx`.
- A role shows its company link and dates, title, a short paragraph, tool logos, bullet points, then coverage.

## Where things are

- Roles: `lib/jobs.ts`, with the long text in `content/work/`.
- Photos: `lib/photos.ts`, with the files in `public/photos/`.
- Colours: `app/globals.css`. The site follows the visitor's light or dark setting.
- The site calls no actions yet, so it does not depend on the server package. To use one, add `"@portfolio/server": "workspace:*"` back to `package.json`, `transpilePackages` to `next.config.ts`, and `lib/api.ts`, as in a new Defect app.
