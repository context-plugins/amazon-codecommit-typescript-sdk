import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteApprovalRuleTemplate = {
  CodeCommit20150413DeleteApprovalRuleTemplate: "CodeCommit_20150413.DeleteApprovalRuleTemplate",
} as const;
export type XAmzTargetDeleteApprovalRuleTemplate =
  | (typeof XAmzTargetDeleteApprovalRuleTemplate)[keyof typeof XAmzTargetDeleteApprovalRuleTemplate]
  | (string & {});

export const xAmzTargetDeleteApprovalRuleTemplateSchema: EnumSchema<XAmzTargetDeleteApprovalRuleTemplate> =
  s.enumOf<XAmzTargetDeleteApprovalRuleTemplate>(XAmzTargetDeleteApprovalRuleTemplate);
