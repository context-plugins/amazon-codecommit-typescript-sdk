import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { repositoryTriggerSchema, type RepositoryTrigger } from "./repository-trigger.js";

export type PutRepositoryTriggersInput = {
  /** The name of the repository where you want to create or update the trigger. */
  repositoryName: string;
  /** The JSON block of configuration information for each trigger. */
  triggers: RepositoryTrigger[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRepositoryTriggersInputSchema: Schema<PutRepositoryTriggersInput> =
  s.object<PutRepositoryTriggersInput>(
    {
      repositoryName: s.string(),
      triggers: s.array(s.lazy(() => repositoryTriggerSchema)),
    },
    { additionalProperties: s.json() },
  );
