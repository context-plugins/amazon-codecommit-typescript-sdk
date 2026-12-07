import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conflictMetadataSchema, type ConflictMetadata } from "./conflict-metadata.js";
import { mergeHunkSchema, type MergeHunk } from "./merge-hunk.js";

export type Conflict = {
  conflictMetadata?: ConflictMetadata;
  /** A list of hunks that contain the differences between files or lines causing the conflict. */
  mergeHunks?: MergeHunk[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictSchema: Schema<Conflict> = s.object<Conflict>(
  {
    conflictMetadata: s.optional(s.lazy(() => conflictMetadataSchema)),
    mergeHunks: s.optional(s.array(s.lazy(() => mergeHunkSchema))),
  },
  { additionalProperties: s.json() },
);
