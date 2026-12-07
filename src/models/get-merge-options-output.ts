import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mergeOptionGetMergeOptionsOutputSchema,
  type MergeOptionGetMergeOptionsOutput,
} from "./merge-option-get-merge-options-output.js";

export type GetMergeOptionsOutput = {
  /** The merge option or strategy used to merge the code. */
  mergeOptions: MergeOptionGetMergeOptionsOutput[];
  /** The commit ID of the source commit specifier that was used in the merge evaluation. */
  sourceCommitId: string;
  /** The commit ID of the destination commit specifier that was used in the merge evaluation. */
  destinationCommitId: string;
  /** The commit ID of the merge base. */
  baseCommitId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMergeOptionsOutputSchema: Schema<GetMergeOptionsOutput> = s.object<GetMergeOptionsOutput>(
  {
    mergeOptions: s.array(s.lazy(() => mergeOptionGetMergeOptionsOutputSchema)),
    sourceCommitId: s.string(),
    destinationCommitId: s.string(),
    baseCommitId: s.string(),
  },
  { additionalProperties: s.json() },
);
