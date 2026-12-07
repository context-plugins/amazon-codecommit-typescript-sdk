import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateApprovalRuleTemplate = {
  CodeCommit20150413CreateApprovalRuleTemplate: "CodeCommit_20150413.CreateApprovalRuleTemplate",
} as const;
export type XAmzTargetCreateApprovalRuleTemplate =
  | (typeof XAmzTargetCreateApprovalRuleTemplate)[keyof typeof XAmzTargetCreateApprovalRuleTemplate]
  | (string & {});

export const xAmzTargetCreateApprovalRuleTemplateSchema: EnumSchema<XAmzTargetCreateApprovalRuleTemplate> =
  s.enumOf<XAmzTargetCreateApprovalRuleTemplate>(XAmzTargetCreateApprovalRuleTemplate);
