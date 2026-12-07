import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fileModeAwsCodeCommitOperationsApiSchema,
  type FileModeAwsCodeCommitOperationsApi,
} from "./file-mode-aws-code-commit-operations-api.js";
import { replacementTypeSchema, type ReplacementType } from "./replacement-type.js";

export type ReplaceContentEntry = {
  /** The path of the conflicting file. */
  filePath: string;
  /** The replacement type to use when determining how to resolve the conflict. */
  replacementType: ReplacementType;
  /** The base-64 encoded content to use when the replacement type is USE_NEW_CONTENT. */
  content?: string;
  /** The file mode to apply during conflict resoltion. */
  fileMode?: FileModeAwsCodeCommitOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaceContentEntrySchema: Schema<ReplaceContentEntry> = s.object<ReplaceContentEntry>(
  {
    filePath: s.string(),
    replacementType: replacementTypeSchema,
    content: s.optional(s.string()),
    fileMode: s.optional(s.lazy(() => fileModeAwsCodeCommitOperationsApiSchema)),
  },
  { additionalProperties: s.json() },
);
