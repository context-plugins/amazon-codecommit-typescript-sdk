import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  repositoryTriggerExecutionFailureSchema,
  type RepositoryTriggerExecutionFailure,
} from "./repository-trigger-execution-failure.js";

export type TestRepositoryTriggersOutput = {
  /**
   * The list of triggers that were successfully tested. This list provides the names of the
   * triggers that were successfully tested, separated by commas.
   */
  successfulExecutions?: string[];
  /**
   * The list of triggers that were not tested. This list provides the names of the triggers that
   * could not be tested, separated by commas.
   */
  failedExecutions?: RepositoryTriggerExecutionFailure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testRepositoryTriggersOutputSchema: Schema<TestRepositoryTriggersOutput> =
  s.object<TestRepositoryTriggersOutput>(
    {
      successfulExecutions: s.optional(s.array(s.string())),
      failedExecutions: s.optional(s.array(s.lazy(() => repositoryTriggerExecutionFailureSchema))),
    },
    { additionalProperties: s.json() },
  );
