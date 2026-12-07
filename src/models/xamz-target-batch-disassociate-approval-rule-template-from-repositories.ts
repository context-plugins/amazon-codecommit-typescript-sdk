import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositories = {
  CodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositories:
    "CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories",
} as const;
export type XAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositories =
  | (typeof XAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositories)[keyof typeof XAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositories]
  | (string & {});

export const xAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositoriesSchema: EnumSchema<XAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositories> =
  s.enumOf<XAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositories>(
    XAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositories,
  );
