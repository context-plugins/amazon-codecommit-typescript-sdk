import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRepositoriesForApprovalRuleTemplate = {
  CodeCommit20150413ListRepositoriesForApprovalRuleTemplate:
    "CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate",
} as const;
export type XAmzTargetListRepositoriesForApprovalRuleTemplate =
  | (typeof XAmzTargetListRepositoriesForApprovalRuleTemplate)[keyof typeof XAmzTargetListRepositoriesForApprovalRuleTemplate]
  | (string & {});

export const xAmzTargetListRepositoriesForApprovalRuleTemplateSchema: EnumSchema<XAmzTargetListRepositoriesForApprovalRuleTemplate> =
  s.enumOf<XAmzTargetListRepositoriesForApprovalRuleTemplate>(
    XAmzTargetListRepositoriesForApprovalRuleTemplate,
  );
