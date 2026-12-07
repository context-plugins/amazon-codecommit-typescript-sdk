import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRepositoryTriggersInput = {
  /** The name of the repository for which the trigger is configured. */
  repositoryName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRepositoryTriggersInputSchema: Schema<GetRepositoryTriggersInput> =
  s.object<GetRepositoryTriggersInput>(
    {
      repositoryName: s.string(),
    },
    { additionalProperties: s.json() },
  );
