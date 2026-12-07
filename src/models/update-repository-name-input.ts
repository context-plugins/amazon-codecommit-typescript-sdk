import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateRepositoryNameInput = {
  /** The current name of the repository. */
  oldName: string;
  /** The new name for the repository. */
  newName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRepositoryNameInputSchema: Schema<UpdateRepositoryNameInput> =
  s.object<UpdateRepositoryNameInput>(
    {
      oldName: s.string(),
      newName: s.string(),
    },
    { additionalProperties: s.json() },
  );
