# portfolio

Made with `defect new` (runtime: bun).

The server is written with [Effect](https://effect.website). Its versions are pinned, because the Effect modules used for
HTTP, SQL and workflows are still marked unstable. Upgrade them deliberately.

## Start

1. Run `bun install`.
2. Open Docker, and run `bun dev`, and open http://localhost:3000.

`dev` starts everything: the services in `compose.yaml`, which is the database, then the app and
[Drizzle Studio](https://local.drizzle.studio) to look at the data. The services keep running after it stops, until
`docker compose stop`. To use a Postgres of your own instead, set `DATABASE_URL` in `.env`. Any other services still
start.

In this folder, this adds a feature. `remove` takes one out, and `features` lists them:

```sh
npx --allow-git=root github:deagil/defect add workflows
```

## Who can do what

Signed-in users can do nothing until they hold a role. Actions declare permissions, roles hold permissions,
and people hold roles. The roles an app starts with are in `apps/server/src/roles.ts`: admin holds every
permission.

Make yourself admin: sign up, then run `bun grant you@example.com` (or set `ADMIN_EMAIL` and restart).
After that, manage roles with the `roles.list`, `roles.save`, `roles.assign` and `roles.unassign` actions.
Nobody can give out a permission they do not hold.

## Check your work

- `bun quality:fast` runs before every push. It needs no database.
- `bun quality:full` adds the integration tests, which need Postgres. `bun services` starts it if `dev` is not running. CI runs both.

Make the `required` CI job a required check on `main`.
