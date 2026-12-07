import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserInfo = {
  /** The name of the user who made the specified commit. */
  name?: string;
  /** The email address associated with the user who made the commit, if any. */
  email?: string;
  /** The date when the specified commit was commited, in timestamp format with GMT offset. */
  date?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userInfoSchema: Schema<UserInfo> = s.object<UserInfo>(
  {
    name: s.optional(s.string()),
    email: s.optional(s.string()),
    date: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
