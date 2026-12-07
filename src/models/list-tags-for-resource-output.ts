import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsForResourceOutput = {
  /** A list of tag key and value pairs associated with the specified resource. */
  tags?: Record<string, string>;
  /** An enumeration token that allows the operation to batch the next results of the operation. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceOutputSchema: Schema<ListTagsForResourceOutput> =
  s.object<ListTagsForResourceOutput>(
    {
      tags: s.optional(s.record(s.string(), s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
