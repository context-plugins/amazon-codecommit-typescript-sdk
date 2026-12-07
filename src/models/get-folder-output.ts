import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileSchema, type File } from "./file.js";
import { folderSchema, type Folder } from "./folder.js";
import { subModuleSchema, type SubModule } from "./sub-module.js";
import { symbolicLinkSchema, type SymbolicLink } from "./symbolic-link.js";

export type GetFolderOutput = {
  /** The full commit ID used as a reference for the returned version of the folder content. */
  commitId: string;
  /** The fully qualified path of the folder whose contents are returned. */
  folderPath: string;
  /** The full SHA-1 pointer of the tree information for the commit that contains the folder. */
  treeId?: string;
  /** The list of folders that exist under the specified folder, if any. */
  subFolders?: Folder[];
  /** The list of files in the specified folder, if any. */
  files?: File[];
  /** The list of symbolic links to other files and folders in the specified folder, if any. */
  symbolicLinks?: SymbolicLink[];
  /** The list of submodules in the specified folder, if any. */
  subModules?: SubModule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFolderOutputSchema: Schema<GetFolderOutput> = s.object<GetFolderOutput>(
  {
    commitId: s.string(),
    folderPath: s.string(),
    treeId: s.optional(s.string()),
    subFolders: s.optional(s.array(s.lazy(() => folderSchema))),
    files: s.optional(s.array(s.lazy(() => fileSchema))),
    symbolicLinks: s.optional(s.array(s.lazy(() => symbolicLinkSchema))),
    subModules: s.optional(s.array(s.lazy(() => subModuleSchema))),
  },
  { additionalProperties: s.json() },
);
