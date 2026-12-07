import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file mode to apply during conflict resoltion. */
export const FileModeAwsCodeCommitOperationsApi = {
  Executable: "EXECUTABLE",
  Normal: "NORMAL",
  Symlink: "SYMLINK",
} as const;
export type FileModeAwsCodeCommitOperationsApi =
  | (typeof FileModeAwsCodeCommitOperationsApi)[keyof typeof FileModeAwsCodeCommitOperationsApi]
  | (string & {});

export const fileModeAwsCodeCommitOperationsApiSchema: EnumSchema<FileModeAwsCodeCommitOperationsApi> =
  s.enumOf<FileModeAwsCodeCommitOperationsApi>(FileModeAwsCodeCommitOperationsApi);
