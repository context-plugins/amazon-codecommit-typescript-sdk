import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSchema, type Event } from "./event.js";

export type RepositoryTrigger = {
  /** The name of the trigger. */
  name: string;
  /**
   * The ARN of the resource that is the target for a trigger (for example, the ARN of a topic in
   * Amazon SNS).
   */
  destinationArn: string;
  /**
   * Any custom data associated with the trigger to be included in the information sent to the
   * target of the trigger.
   */
  customData?: string;
  /**
   * The branches to be included in the trigger configuration. If you specify an empty array, the
   * trigger applies to all branches. Although no content is required in the array, you must include
   * the array itself.
   */
  branches?: string[];
  /**
   * The repository events that cause the trigger to run actions in another service, such as sending
   * a notification through Amazon SNS. The valid value "all" cannot be used with any other values.
   */
  events: Event[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repositoryTriggerSchema: Schema<RepositoryTrigger> = s.object<RepositoryTrigger>(
  {
    name: s.string(),
    destinationArn: s.string(),
    customData: s.optional(s.string()),
    branches: s.optional(s.array(s.string())),
    events: s.array(s.lazy(() => eventSchema)),
  },
  { additionalProperties: s.json() },
);
