import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies which branch to use when resolving conflicts, or whether to attempt automatically
 * merging two versions of a file. The default is NONE, which requires any conflicts to be resolved
 * manually before the merge operation is successful.
 */
export const ConflictResolutionStrategy = {
  None: "NONE",
  AcceptSource: "ACCEPT_SOURCE",
  AcceptDestination: "ACCEPT_DESTINATION",
  Automerge: "AUTOMERGE",
} as const;
export type ConflictResolutionStrategy =
  | (typeof ConflictResolutionStrategy)[keyof typeof ConflictResolutionStrategy]
  | (string & {});

export const conflictResolutionStrategySchema: EnumSchema<ConflictResolutionStrategy> =
  s.enumOf<ConflictResolutionStrategy>(ConflictResolutionStrategy);
