import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReactionValueFormats = {
  /**
   * The Emoji Version 1.0 graphic of the reaction. These graphics are interpreted slightly
   * differently on different operating systems.
   */
  emoji?: string;
  /**
   * The emoji short code for the reaction. Short codes are interpreted slightly differently on
   * different operating systems.
   */
  shortCode?: string;
  /** The Unicode codepoint for the reaction. */
  unicode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reactionValueFormatsSchema: Schema<ReactionValueFormats> = s.object<ReactionValueFormats>(
  {
    emoji: s.optional(s.string()),
    shortCode: s.optional(s.string()),
    unicode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
