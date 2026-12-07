import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { repositoryTriggerSchema, type RepositoryTrigger } from "./repository-trigger.js";

export type GetRepositoryTriggersOutput = {
  /** The system-generated unique ID for the trigger. */
  configurationId?: string;
  /** The JSON block of configuration information for each trigger. */
  triggers?: RepositoryTrigger[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRepositoryTriggersOutputSchema: Schema<GetRepositoryTriggersOutput> =
  s.object<GetRepositoryTriggersOutput>(
    {
      configurationId: s.optional(s.string()),
      triggers: s.optional(s.array(s.lazy(() => repositoryTriggerSchema))),
    },
    { additionalProperties: s.json() },
  );
