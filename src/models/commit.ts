import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userInfoSchema, type UserInfo } from "./user-info.js";

export type Commit = {
  /** The full SHA ID of the specified commit. */
  commitId?: string;
  /** Tree information for the specified commit. */
  treeId?: string;
  /**
   * A list of parent commits for the specified commit. Each parent commit ID is the full commit ID.
   */
  parents?: string[];
  /** The commit message associated with the specified commit. */
  message?: string;
  author?: UserInfo;
  committer?: UserInfo;
  /** Any other data associated with the specified commit. */
  additionalData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commitSchema: Schema<Commit> = s.object<Commit>(
  {
    commitId: s.optional(s.string()),
    treeId: s.optional(s.string()),
    parents: s.optional(s.array(s.string())),
    message: s.optional(s.string()),
    author: s.optional(s.lazy(() => userInfoSchema)),
    committer: s.optional(s.lazy(() => userInfoSchema)),
    additionalData: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
