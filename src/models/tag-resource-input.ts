import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagResourceInput = {
  /** The Amazon Resource Name (ARN) of the resource to which you want to add or update tags. */
  resourceArn: string;
  /** The key-value pair to use when tagging this repository. */
  tags: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagResourceInputSchema: Schema<TagResourceInput> = s.object<TagResourceInput>(
  {
    resourceArn: s.string(),
    tags: s.record(s.string(), s.string()),
  },
  { additionalProperties: s.json() },
);
