import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RepositoryTriggerExecutionFailure = {
  /** The name of the trigger that did not run. */
  trigger?: string;
  /** Message information about the trigger that did not run. */
  failureMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repositoryTriggerExecutionFailureSchema: Schema<RepositoryTriggerExecutionFailure> =
  s.object<RepositoryTriggerExecutionFailure>(
    {
      trigger: s.optional(s.string()),
      failureMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
