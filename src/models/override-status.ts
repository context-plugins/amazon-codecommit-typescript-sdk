import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the override event. */
export const OverrideStatus = {
  Override: "OVERRIDE",
  Revoke: "REVOKE",
} as const;
export type OverrideStatus = (typeof OverrideStatus)[keyof typeof OverrideStatus] | (string & {});

export const overrideStatusSchema: EnumSchema<OverrideStatus> = s.enumOf<OverrideStatus>(OverrideStatus);
