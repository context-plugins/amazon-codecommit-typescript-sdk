import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubModule = {
  /** The commit ID that contains the reference to the submodule. */
  commitId?: string;
  /** The fully qualified path to the folder that contains the reference to the submodule. */
  absolutePath?: string;
  /** The relative path of the submodule from the folder where the query originated. */
  relativePath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subModuleSchema: Schema<SubModule> = s.object<SubModule>(
  {
    commitId: s.optional(s.string()),
    absolutePath: s.optional(s.string()),
    relativePath: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
