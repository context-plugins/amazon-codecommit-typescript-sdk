import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { repositoryTriggerSchema, type RepositoryTrigger } from "./repository-trigger.js";

export type TestRepositoryTriggersInput = {
  /** The name of the repository in which to test the triggers. */
  repositoryName: string;
  /** The list of triggers to test. */
  triggers: RepositoryTrigger[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testRepositoryTriggersInputSchema: Schema<TestRepositoryTriggersInput> =
  s.object<TestRepositoryTriggersInput>(
    {
      repositoryName: s.string(),
      triggers: s.array(s.lazy(() => repositoryTriggerSchema)),
    },
    { additionalProperties: s.json() },
  );
