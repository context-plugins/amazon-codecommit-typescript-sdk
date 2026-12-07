import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commitSchema, type Commit } from "./commit.js";

export type GetCommitOutput = {
  commit: Commit;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCommitOutputSchema: Schema<GetCommitOutput> = s.object<GetCommitOutput>(
  {
    commit: commitSchema,
  },
  { additionalProperties: s.json() },
);
