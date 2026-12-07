import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAssociatedApprovalRuleTemplatesForRepository = {
  CodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepository:
    "CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository",
} as const;
export type XAmzTargetListAssociatedApprovalRuleTemplatesForRepository =
  | (typeof XAmzTargetListAssociatedApprovalRuleTemplatesForRepository)[keyof typeof XAmzTargetListAssociatedApprovalRuleTemplatesForRepository]
  | (string & {});

export const xAmzTargetListAssociatedApprovalRuleTemplatesForRepositorySchema: EnumSchema<XAmzTargetListAssociatedApprovalRuleTemplatesForRepository> =
  s.enumOf<XAmzTargetListAssociatedApprovalRuleTemplatesForRepository>(
    XAmzTargetListAssociatedApprovalRuleTemplatesForRepository,
  );
