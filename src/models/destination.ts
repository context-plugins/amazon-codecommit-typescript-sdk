import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file mode of a file in the destination of a merge or pull request. */
export const Destination = {
  Executable: "EXECUTABLE",
  Normal: "NORMAL",
  Symlink: "SYMLINK",
} as const;
export type Destination = (typeof Destination)[keyof typeof Destination] | (string & {});

export const destinationSchema: EnumSchema<Destination> = s.enumOf<Destination>(Destination);
