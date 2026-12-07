import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetApprovalRuleTemplate = {
  CodeCommit20150413GetApprovalRuleTemplate: "CodeCommit_20150413.GetApprovalRuleTemplate",
} as const;
export type XAmzTargetGetApprovalRuleTemplate =
  | (typeof XAmzTargetGetApprovalRuleTemplate)[keyof typeof XAmzTargetGetApprovalRuleTemplate]
  | (string & {});

export const xAmzTargetGetApprovalRuleTemplateSchema: EnumSchema<XAmzTargetGetApprovalRuleTemplate> =
  s.enumOf<XAmzTargetGetApprovalRuleTemplate>(XAmzTargetGetApprovalRuleTemplate);
