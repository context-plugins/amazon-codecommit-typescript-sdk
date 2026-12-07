import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { differenceSchema, type Difference } from "./difference.js";

export type GetDifferencesOutput = {
  /**
   * A data type object that contains information about the differences, including whether the
   * difference is added, modified, or deleted (A, D, M).
   */
  differences?: Difference[];
  /** An enumeration token that can be used in a request to return the next batch of the results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDifferencesOutputSchema: Schema<GetDifferencesOutput> = s.object<GetDifferencesOutput>(
  {
    differences: s.optional(s.array(s.lazy(() => differenceSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
