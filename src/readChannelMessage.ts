import { client } from "./slackClient";

export async function readChannelMessages(
  channel: string,
  limit: number = 10
) {
  const result = await client.conversations.history({ channel, limit });
  return result.messages ?? [];
}