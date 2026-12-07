import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationSchema, type Location } from "./location.js";

export type PostCommentForComparedCommitInput = {
  /**
   * The name of the repository where you want to post a comment on the comparison between commits.
   */
  repositoryName: string;
  /**
   * To establish the directionality of the comparison, the full commit ID of the before commit.
   * Required for commenting on any commit unless that commit is the initial commit.
   */
  beforeCommitId?: string;
  /** To establish the directionality of the comparison, the full commit ID of the after commit. */
  afterCommitId: string;
  location?: Location;
  /** The content of the comment you want to make. */
  content: string;
  /**
   * A unique, client-generated idempotency token that, when provided in a request, ensures the
   * request cannot be repeated with a changed parameter. If a request is received with the same
   * parameters and a token is included, the request returns information about the initial request
   * that used that token.
   */
  clientRequestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postCommentForComparedCommitInputSchema: Schema<PostCommentForComparedCommitInput> =
  s.object<PostCommentForComparedCommitInput>(
    {
      repositoryName: s.string(),
      beforeCommitId: s.optional(s.string()),
      afterCommitId: s.string(),
      location: s.optional(s.lazy(() => locationSchema)),
      content: s.string(),
      clientRequestToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
