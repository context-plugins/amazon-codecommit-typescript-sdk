import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { baseObjectTypesSchema, type BaseObjectTypes } from "./base-object-types.js";
import { destinationObjectTypesSchema, type DestinationObjectTypes } from "./destination-object-types.js";
import { sourceObjectTypesSchema, type SourceObjectTypes } from "./source-object-types.js";

export type ObjectTypes = {
  /** The type of the object in the source branch. */
  source?: SourceObjectTypes;
  /** The type of the object in the destination branch. */
  destination?: DestinationObjectTypes;
  /** The type of the object in the base commit of the merge. */
  base?: BaseObjectTypes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const objectTypesSchema: Schema<ObjectTypes> = s.object<ObjectTypes>(
  {
    source: s.optional(s.lazy(() => sourceObjectTypesSchema)),
    destination: s.optional(s.lazy(() => destinationObjectTypesSchema)),
    base: s.optional(s.lazy(() => baseObjectTypesSchema)),
  },
  { additionalProperties: s.json() },
);
