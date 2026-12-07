import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fileModeAwsCodeCommitFileApiSchema,
  type FileModeAwsCodeCommitFileApi,
} from "./file-mode-aws-code-commit-file-api.js";

export type GetFileOutput = {
  /** The full commit ID of the commit that contains the content returned by GetFile. */
  commitId: string;
  /** The blob ID of the object that represents the file content. */
  blobId: string;
  /** The fully qualified path to the specified file. Returns the name and extension of the file. */
  filePath: string;
  /**
   * The extrapolated file mode permissions of the blob. Valid values include strings such as
   * EXECUTABLE and not numeric values. The file mode permissions returned by this API are not the
   * standard file mode permission values, such as 100644, but rather extrapolated values. See the
   * supported return values.
   */
  fileMode: FileModeAwsCodeCommitFileApi;
  /** The size of the contents of the file, in bytes. */
  fileSize: number;
  /** The base-64 encoded binary data object that represents the content of the file. */
  fileContent: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFileOutputSchema: Schema<GetFileOutput> = s.object<GetFileOutput>(
  {
    commitId: s.string(),
    blobId: s.string(),
    filePath: s.string(),
    fileMode: fileModeAwsCodeCommitFileApiSchema,
    fileSize: s.int(),
    fileContent: s.string(),
  },
  { additionalProperties: s.json() },
);
