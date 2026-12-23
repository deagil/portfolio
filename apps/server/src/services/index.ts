import { Layer } from "effect";
// defect:feature storage (off)

/**
 * Every service of the app, merged into one layer. Add yours to the list, such as `Invoices.layer`. A
 * service holds logic that several actions or workflows share. The server does not compile while one that
 * they use is missing here.
 */
export const ServicesLive = Layer.mergeAll(
  // defect:feature storage (off)
  Layer.empty,
);
