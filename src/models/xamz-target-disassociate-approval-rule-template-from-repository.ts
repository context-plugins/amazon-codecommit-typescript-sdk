import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateApprovalRuleTemplateFromRepository = {
  CodeCommit20150413DisassociateApprovalRuleTemplateFromRepository:
    "CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository",
} as const;
export type XAmzTargetDisassociateApprovalRuleTemplateFromRepository =
  | (typeof XAmzTargetDisassociateApprovalRuleTemplateFromRepository)[keyof typeof XAmzTargetDisassociateApprovalRuleTemplateFromRepository]
  | (string & {});

export const xAmzTargetDisassociateApprovalRuleTemplateFromRepositorySchema: EnumSchema<XAmzTargetDisassociateApprovalRuleTemplateFromRepository> =
  s.enumOf<XAmzTargetDisassociateApprovalRuleTemplateFromRepository>(
    XAmzTargetDisassociateApprovalRuleTemplateFromRepository,
  );
