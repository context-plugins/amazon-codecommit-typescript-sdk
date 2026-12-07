import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileModeSymbolicLinkSchema, type FileModeSymbolicLink } from "./file-mode-symbolic-link.js";

export type SymbolicLink = {
  /** The blob ID that contains the information about the symbolic link. */
  blobId?: string;
  /** The fully qualified path to the folder that contains the symbolic link. */
  absolutePath?: string;
  /** The relative path of the symbolic link from the folder where the query originated. */
  relativePath?: string;
  /** The file mode permissions of the blob that cotains information about the symbolic link. */
  fileMode?: FileModeSymbolicLink;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const symbolicLinkSchema: Schema<SymbolicLink> = s.object<SymbolicLink>(
  {
    blobId: s.optional(s.string()),
    absolutePath: s.optional(s.string()),
    relativePath: s.optional(s.string()),
    fileMode: s.optional(s.lazy(() => fileModeSymbolicLinkSchema)),
  },
  { additionalProperties: s.json() },
);
