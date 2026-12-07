import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchAssociateApprovalRuleTemplateWithRepositories = {
  CodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositories:
    "CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories",
} as const;
export type XAmzTargetBatchAssociateApprovalRuleTemplateWithRepositories =
  | (typeof XAmzTargetBatchAssociateApprovalRuleTemplateWithRepositories)[keyof typeof XAmzTargetBatchAssociateApprovalRuleTemplateWithRepositories]
  | (string & {});

export const xAmzTargetBatchAssociateApprovalRuleTemplateWithRepositoriesSchema: EnumSchema<XAmzTargetBatchAssociateApprovalRuleTemplateWithRepositories> =
  s.enumOf<XAmzTargetBatchAssociateApprovalRuleTemplateWithRepositories>(
    XAmzTargetBatchAssociateApprovalRuleTemplateWithRepositories,
  );
