import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";

export default definePluginEntry({
  id: "openclaw-memory-cdc",
  name: "Memory CDC",
  description: "Change Data Capture for agent memory via NATS event streams",
  register(api) {
    // TODO: register hooks (compact:after, message:sent, message:received, agent:bootstrap)
    // TODO: register tools (cdc_subscribe, cdc_unsubscribe, cdc_publish, cdc_list_topics, cdc_status)
    // TODO: register NATS background service
    api.logger.info("Memory CDC plugin registered");
  },
});
