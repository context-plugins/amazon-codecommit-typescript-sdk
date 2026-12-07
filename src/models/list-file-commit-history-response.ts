import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileVersionSchema, type FileVersion } from "./file-version.js";

export type ListFileCommitHistoryResponse = {
  /**
   * An array of FileVersion objects that form a directed acyclic graph (DAG) of the changes to the
   * file made by the commits that changed the file.
   */
  revisionDag: FileVersion[];
  /** An enumeration token that can be used to return the next batch of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFileCommitHistoryResponseSchema: Schema<ListFileCommitHistoryResponse> =
  s.object<ListFileCommitHistoryResponse>(
    {
      revisionDag: s.array(s.lazy(() => fileVersionSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
