import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateApprovalRuleTemplateContent = {
  CodeCommit20150413UpdateApprovalRuleTemplateContent:
    "CodeCommit_20150413.UpdateApprovalRuleTemplateContent",
} as const;
export type XAmzTargetUpdateApprovalRuleTemplateContent =
  | (typeof XAmzTargetUpdateApprovalRuleTemplateContent)[keyof typeof XAmzTargetUpdateApprovalRuleTemplateContent]
  | (string & {});

export const xAmzTargetUpdateApprovalRuleTemplateContentSchema: EnumSchema<XAmzTargetUpdateApprovalRuleTemplateContent> =
  s.enumOf<XAmzTargetUpdateApprovalRuleTemplateContent>(XAmzTargetUpdateApprovalRuleTemplateContent);
