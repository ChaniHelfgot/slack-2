import { client } from "./slackClient";

export async function listAllUsers() {
  const result = await client.users.list();
  if (!result.ok) throw new Error(result.error);
  return result.members ?? [];
}
