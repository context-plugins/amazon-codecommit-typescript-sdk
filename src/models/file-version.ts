import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commitSchema, type Commit } from "./commit.js";

export type FileVersion = {
  commit?: Commit;
  /** The blob ID of the object that represents the content of the file in this version. */
  blobId?: string;
  /**
   * The name and path of the file at which this blob is indexed which contains the data for this
   * version of the file. This value will vary between file versions if a file is renamed or if its
   * path changes.
   */
  path?: string;
  /**
   * An array of commit IDs that contain more recent versions of this file. If there are no
   * additional versions of the file, this array will be empty.
   */
  revisionChildren?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileVersionSchema: Schema<FileVersion> = s.object<FileVersion>(
  {
    commit: s.optional(s.lazy(() => commitSchema)),
    blobId: s.optional(s.string()),
    path: s.optional(s.string()),
    revisionChildren: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
