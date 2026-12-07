import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetBlobOutput = {
  /** The content of the blob, usually a file. */
  content: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBlobOutputSchema: Schema<GetBlobOutput> = s.object<GetBlobOutput>(
  {
    content: s.string(),
  },
  { additionalProperties: s.json() },
);
