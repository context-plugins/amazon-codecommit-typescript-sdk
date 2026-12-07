import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateRepositoryEncryptionKey = {
  CodeCommit20150413UpdateRepositoryEncryptionKey: "CodeCommit_20150413.UpdateRepositoryEncryptionKey",
} as const;
export type XAmzTargetUpdateRepositoryEncryptionKey =
  | (typeof XAmzTargetUpdateRepositoryEncryptionKey)[keyof typeof XAmzTargetUpdateRepositoryEncryptionKey]
  | (string & {});

export const xAmzTargetUpdateRepositoryEncryptionKeySchema: EnumSchema<XAmzTargetUpdateRepositoryEncryptionKey> =
  s.enumOf<XAmzTargetUpdateRepositoryEncryptionKey>(XAmzTargetUpdateRepositoryEncryptionKey);
