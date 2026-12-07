import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPullRequestOverrideStateOutput = {
  /**
   * A Boolean value that indicates whether a pull request has had its rules set aside (TRUE) or
   * whether all approval rules still apply (FALSE).
   */
  overridden?: boolean;
  /**
   * The Amazon Resource Name (ARN) of the user or identity that overrode the rules and their
   * requirements for the pull request.
   */
  overrider?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPullRequestOverrideStateOutputSchema: Schema<GetPullRequestOverrideStateOutput> =
  s.object<GetPullRequestOverrideStateOutput>(
    {
      overridden: s.optional(s.boolean()),
      overrider: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
