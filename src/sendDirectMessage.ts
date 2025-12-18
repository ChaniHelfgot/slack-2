import { client } from "./slackClient";

export async function sendDirectMessage(userId: string, message: string) {
  await client.chat.postMessage({
    channel: userId,
    text: message,
  });
}
