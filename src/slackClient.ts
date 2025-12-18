import { WebClient } from "@slack/web-api";
import dotenv from "dotenv";
dotenv.config();

const token = process.env.SLACK_BOT_TOKEN ?? "";
if (!token) throw new Error("Missing SLACK_BOT_TOKEN");

export const client = new WebClient(token);