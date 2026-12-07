import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commentsForComparedCommitSchema,
  type CommentsForComparedCommit,
} from "./comments-for-compared-commit.js";

export type GetCommentsForComparedCommitOutput = {
  /** A list of comment objects on the compared commit. */
  commentsForComparedCommitData?: CommentsForComparedCommit[];
  /** An enumeration token that can be used in a request to return the next batch of the results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCommentsForComparedCommitOutputSchema: Schema<GetCommentsForComparedCommitOutput> =
  s.object<GetCommentsForComparedCommitOutput>(
    {
      commentsForComparedCommitData: s.optional(s.array(s.lazy(() => commentsForComparedCommitSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
