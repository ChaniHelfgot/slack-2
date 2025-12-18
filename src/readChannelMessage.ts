import { client } from "./slackClient";
import { channel } from "./slackClient";

export async function readChannelMessages(
  limit: number = 10
) {
  const result = await client.conversations.history({ channel, limit });
  return result.messages ?? [];
}
