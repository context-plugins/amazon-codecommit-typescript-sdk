import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApprovalRuleNameRequiredException = {
  /** Any message associated with the exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const approvalRuleNameRequiredExceptionSchema: Schema<ApprovalRuleNameRequiredException> =
  s.object<ApprovalRuleNameRequiredException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
