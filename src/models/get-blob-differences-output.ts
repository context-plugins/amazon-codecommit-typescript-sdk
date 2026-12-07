import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diffHunkSchema, type DiffHunk } from "./diff-hunk.js";

export type GetBlobDifferencesOutput = {
  /**
   * An ordered list of diff hunks. Each hunk represents a contiguous run of changed and adjacent
   * context lines. The list is empty when the blobs are identical or when the content is binary.
   * The list is also empty when a paginated request has already returned all hunks in earlier
   * pages, in which case NextToken is also null.
   */
  hunks: DiffHunk[];
  /**
   * Specifies whether the operation treated the diff content as binary. When true, the operation
   * does not compute a line-level diff and hunks is empty.
   */
  isBinary: boolean;
  /**
   * The size, in bytes, of the blob identified by beforeBlobId. Returns 0 when you do not specify
   * beforeBlobId.
   */
  beforeBlobSize?: number;
  /** The size, in bytes, of the blob identified by afterBlobId. */
  afterBlobSize: number;
  /**
   * An enumeration token that can be used in a request to return the next batch of DiffHunk
   * entries. null when the response contains the final page of the diff.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBlobDifferencesOutputSchema: Schema<GetBlobDifferencesOutput> =
  s.object<GetBlobDifferencesOutput>(
    {
      hunks: s.array(s.lazy(() => diffHunkSchema)),
      isBinary: s.boolean(),
      beforeBlobSize: s.optional(s.int()),
      afterBlobSize: s.int(),
      nextToken: s.optional(s.string()),
      _keysMap: {
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
