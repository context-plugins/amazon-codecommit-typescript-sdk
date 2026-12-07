import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { baseSchema, type Base } from "./base.js";
import { destinationSchema, type Destination } from "./destination.js";
import { sourceSchema, type Source } from "./source.js";

export type FileModes = {
  /** The file mode of a file in the source of a merge or pull request. */
  source?: Source;
  /** The file mode of a file in the destination of a merge or pull request. */
  destination?: Destination;
  /** The file mode of a file in the base of a merge or pull request. */
  base?: Base;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileModesSchema: Schema<FileModes> = s.object<FileModes>(
  {
    source: s.optional(s.lazy(() => sourceSchema)),
    destination: s.optional(s.lazy(() => destinationSchema)),
    base: s.optional(s.lazy(() => baseSchema)),
  },
  { additionalProperties: s.json() },
);
