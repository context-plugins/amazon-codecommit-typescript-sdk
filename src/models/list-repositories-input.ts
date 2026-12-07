import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderSchema, type Order } from "./order.js";
import { sortBySchema, type SortBy } from "./sort-by.js";

export type ListRepositoriesInput = {
  /**
   * An enumeration token that allows the operation to batch the results of the operation. Batch
   * sizes are 1,000 for list repository operations. When the client sends the token back to
   * CodeCommit, another page of 1,000 records is retrieved.
   */
  nextToken?: string;
  /** The criteria used to sort the results of a list repositories operation. */
  sortBy?: SortBy;
  /** The order in which to sort the results of a list repositories operation. */
  order?: Order;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRepositoriesInputSchema: Schema<ListRepositoriesInput> = s.object<ListRepositoriesInput>(
  {
    nextToken: s.optional(s.string()),
    sortBy: s.optional(s.lazy(() => sortBySchema)),
    order: s.optional(s.lazy(() => orderSchema)),
  },
  { additionalProperties: s.json() },
);
