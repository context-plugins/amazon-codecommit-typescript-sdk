import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateApprovalRuleTemplateName = {
  CodeCommit20150413UpdateApprovalRuleTemplateName: "CodeCommit_20150413.UpdateApprovalRuleTemplateName",
} as const;
export type XAmzTargetUpdateApprovalRuleTemplateName =
  | (typeof XAmzTargetUpdateApprovalRuleTemplateName)[keyof typeof XAmzTargetUpdateApprovalRuleTemplateName]
  | (string & {});

export const xAmzTargetUpdateApprovalRuleTemplateNameSchema: EnumSchema<XAmzTargetUpdateApprovalRuleTemplateName> =
  s.enumOf<XAmzTargetUpdateApprovalRuleTemplateName>(XAmzTargetUpdateApprovalRuleTemplateName);
