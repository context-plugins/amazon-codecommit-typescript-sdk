import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListApprovalRuleTemplates = {
  CodeCommit20150413ListApprovalRuleTemplates: "CodeCommit_20150413.ListApprovalRuleTemplates",
} as const;
export type XAmzTargetListApprovalRuleTemplates =
  | (typeof XAmzTargetListApprovalRuleTemplates)[keyof typeof XAmzTargetListApprovalRuleTemplates]
  | (string & {});

export const xAmzTargetListApprovalRuleTemplatesSchema: EnumSchema<XAmzTargetListApprovalRuleTemplates> =
  s.enumOf<XAmzTargetListApprovalRuleTemplates>(XAmzTargetListApprovalRuleTemplates);
