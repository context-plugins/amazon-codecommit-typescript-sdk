import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCommentsForComparedCommitInput = {
  /** The name of the repository where you want to compare commits. */
  repositoryName: string;
  /** To establish the directionality of the comparison, the full commit ID of the before commit. */
  beforeCommitId?: string;
  /** To establish the directionality of the comparison, the full commit ID of the after commit. */
  afterCommitId: string;
  /**
   * An enumeration token that when provided in a request, returns the next batch of the results.
   */
  nextToken?: string;
  /**
   * A non-zero, non-negative integer used to limit the number of returned results. The default is
   * 100 comments, but you can configure up to 500.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCommentsForComparedCommitInputSchema: Schema<GetCommentsForComparedCommitInput> =
  s.object<GetCommentsForComparedCommitInput>(
    {
      repositoryName: s.string(),
      beforeCommitId: s.optional(s.string()),
      afterCommitId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
