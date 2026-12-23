import { Context, Effect } from "effect";
import type { Reach } from "./rules.js";
import type { Reader, TrackedDb } from "./tracked-db.js";
// defect:feature workflows (off)

// What the runner gives a handler for the length of one call. A handler, or a service it calls, asks
// for one by yielding it: `const db = yield* Db`. Asking for one that kind of action does not have,
// such as `Db` in a read, does not compile.
//
// They differ from call to call, so a service's methods ask for them too, and `@effect-leakable-service`
// tells Effect's checker that this is meant.

/**
 * The database, inside this call's transaction. Every write through it is kept in the change log.
 * Only in write actions.
 * @effect-leakable-service
 */
export class Db extends Context.Service<Db, TrackedDb>()("defect/Db") {}

/**
 * The database for reading. In every action, so code that only reads works in both kinds.
 * @effect-leakable-service
 */
export class ReadDb extends Context.Service<ReadDb, Reader>()("defect/ReadDb") {}

/**
 * The signed-in caller. Only in session actions, which the runner refuses to run without one.
 * @effect-leakable-service
 */
export class CurrentActor extends Context.Service<
  CurrentActor,
  {
    readonly id: string;
  }
>()("defect/CurrentActor") {}

/**
 * The record whose secret link the caller came with. Only in actions with `access: rules.byLink(…)`.
 * @effect-leakable-service
 */
export class CurrentLink extends Context.Service<CurrentLink, { readonly id: string }>()("defect/CurrentLink") {}

/**
 * The call itself, in every action. `actorId` is null when an anonymous caller runs a public action.
 * @effect-leakable-service
 */
export class CurrentRequest extends Context.Service<
  CurrentRequest,
  {
    readonly id: string;
    readonly actorId: string | null;
    /** Null in reads. */
    readonly idempotencyKey: string | null;
  }
>()("defect/CurrentRequest") {}

/**
 * What `emit` and `startWorkflow` need. Only in write actions.
 * @effect-leakable-service
 */
export class Effects extends Context.Service<
  Effects,
  {
    readonly emit: (event: string, payload: unknown) => Effect.Effect<void>;
    // defect:feature workflows (off)
  }
>()("defect/Effects") {}

/**
 * Stores a domain event in the same transaction. The action must list the name in `events`.
 * @public Apps call this from their actions.
 */
export const emit = (event: string, payload: unknown): Effect.Effect<void, never, Effects> =>
  Effect.flatMap(Effects, (effects) => effects.emit(event, payload));

// defect:feature workflows (off)

/**
 * What access rules know about this call. For `select` and `recordHistory`, not for handlers.
 * @effect-leakable-service
 */
export class Sight extends Context.Service<Sight, { readonly raw: Reader; readonly reach: Reach }>()("defect/Sight") {}

/** Everything the runner may provide. */
export type CallServices = Db | ReadDb | CurrentActor | CurrentLink | CurrentRequest | Effects | Sight;
