import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsForResourceInput = {
  /**
   * The Amazon Resource Name (ARN) of the resource for which you want to get information about
   * tags, if any.
   */
  resourceArn: string;
  /**
   * An enumeration token that, when provided in a request, returns the next batch of the results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceInputSchema: Schema<ListTagsForResourceInput> =
  s.object<ListTagsForResourceInput>(
    {
      resourceArn: s.string(),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
