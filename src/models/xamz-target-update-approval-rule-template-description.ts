import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateApprovalRuleTemplateDescription = {
  CodeCommit20150413UpdateApprovalRuleTemplateDescription:
    "CodeCommit_20150413.UpdateApprovalRuleTemplateDescription",
} as const;
export type XAmzTargetUpdateApprovalRuleTemplateDescription =
  | (typeof XAmzTargetUpdateApprovalRuleTemplateDescription)[keyof typeof XAmzTargetUpdateApprovalRuleTemplateDescription]
  | (string & {});

export const xAmzTargetUpdateApprovalRuleTemplateDescriptionSchema: EnumSchema<XAmzTargetUpdateApprovalRuleTemplateDescription> =
  s.enumOf<XAmzTargetUpdateApprovalRuleTemplateDescription>(XAmzTargetUpdateApprovalRuleTemplateDescription);
