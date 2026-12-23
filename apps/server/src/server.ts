import { createServer } from "node:http";
import { BunHttpServer } from "@effect/platform-bun";
import { NodeHttpServer } from "@effect/platform-node";
import { Effect, Layer } from "effect";
import * as HttpRouter from "effect/http/HttpRouter";
import { accessRules } from "./access/index.js";
import { actions } from "./actions/index.js";
import { createAuth } from "./auth.js";
// defect:feature email (off)
import { declaredPermissions, syncAccess } from "./core/access.js";
import { installErrorLog } from "./core/errors.js";
import { log } from "./core/log.js";
import { DefaultRateLimit } from "./core/rate-limit.js";
import { cleanupLayer } from "./core/logs.js";
// defect:feature email (off)
import { JsonLogs } from "./core/trace.js";
// defect:feature workflows (off)
import { createPool, databaseLayer } from "./db/client.js";
import { migrate } from "./db/migrate.js";
import { readEnv } from "./env.js";
import { rateLimit } from "./rate-limit.js";
import { IntegrationsLive } from "./integrations/index.js";
import { retention } from "./retention.js";
import { roles } from "./roles.js";
import { ServicesLive } from "./services/index.js";
import { bodyLimit } from "./surfaces/body-limit.js";
import { clientAddress } from "./surfaces/client-address.js";
import { chatRoutes } from "./surfaces/chat.js";
import { httpRoutes } from "./surfaces/http.js";
// defect:feature mcp (off)
import { webhookSources } from "./surfaces/webhook-sources.js";
import { webhookRoutes } from "./surfaces/webhooks.js";
// defect:feature workflows (off)

/** The whole app. Closing its scope stops the server first, then workflows, then the database. */
export const AppLive = Layer.unwrap(
  Effect.gen(function* () {
    const env = yield* Effect.sync(() => readEnv());
    // defect:feature workflows (off)
    yield* Effect.promise(() => migrate(env.databaseUrl));
    const pool = yield* Effect.acquireRelease(
      Effect.sync(() => {
        const opened = createPool(env.databaseUrl);
        installErrorLog(opened);
        return opened;
      }),
      (open) =>
        Effect.promise(() => {
          installErrorLog(undefined);
          return open.end();
        }),
    );
    // Before serving, so a permission removed from the code but still held stops the deploy.
    yield* Effect.promise(() =>
      syncAccess(pool, {
        permissions: declaredPermissions(Object.values(actions), accessRules),
        roles,
        adminEmail: env.adminEmail,
      }),
    );
    // defect:feature email (off)
    const actor = {
      auth: createAuth(
        pool,
        env.authSecret,
        env.authUrl,
        // defect:feature email (off)
      ),
      testAuth: env.testAuth,
    };

    const routes = Layer.mergeAll(
      httpRoutes({ ...actor, actions }),
      // defect:feature mcp (off)
      chatRoutes(actor),
      webhookRoutes({ sources: webhookSources, actions }),
      bodyLimit,
      clientAddress(env.trustedProxies),
    );
    const server =
      "bun" in process.versions
        ? BunHttpServer.layer({ hostname: env.host, port: env.port })
        : NodeHttpServer.layer(createServer, { host: env.host, port: env.port });

    // defect:feature otel (off)

    return Layer.effectDiscard(Effect.sync(() => log("info", `listening on ${env.port}`, { port: env.port }))).pipe(
      Layer.provideMerge(HttpRouter.serve(routes, { disableListenLog: true }).pipe(Layer.provide(server))),
      // defect:feature workflows (off)
      // defect:feature email (off)
      // defect:feature workflows (off)
      // defect:feature email (off)
      Layer.provideMerge(cleanupLayer(retention)),
      Layer.provide(ServicesLive),
      Layer.provide(Layer.succeed(DefaultRateLimit, rateLimit)),
      Layer.provide(IntegrationsLive),
      Layer.provide(databaseLayer(env.databaseUrl)),
      // defect:feature otel (off)
      Layer.provide(JsonLogs),
    );
  }),
);
