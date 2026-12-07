import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The extrapolated file mode permissions of the blob. Valid values include strings such as
 * EXECUTABLE and not numeric values. The file mode permissions returned by this API are not the
 * standard file mode permission values, such as 100644, but rather extrapolated values. See the
 * supported return values.
 */
export const FileModeAwsCodeCommitFileApi = {
  Executable: "EXECUTABLE",
  Normal: "NORMAL",
  Symlink: "SYMLINK",
} as const;
export type FileModeAwsCodeCommitFileApi =
  | (typeof FileModeAwsCodeCommitFileApi)[keyof typeof FileModeAwsCodeCommitFileApi]
  | (string & {});

export const fileModeAwsCodeCommitFileApiSchema: EnumSchema<FileModeAwsCodeCommitFileApi> =
  s.enumOf<FileModeAwsCodeCommitFileApi>(FileModeAwsCodeCommitFileApi);
