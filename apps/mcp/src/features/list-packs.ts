import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { api } from "../lib/api";

const feedSchema = z.object({
  version: z.string(),
  title: z.string(),
  description: z.string().optional(),
  home_page_url: z.string().optional(),
  feed_url: z.string().optional(),
  language: z.string().optional(),
  items: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      content_text: z.string(),
      date_published: z.string().optional(),
      date_modified: z.string(),
      tags: z.array(z.string()).optional(),
    }),
  ),
});

type FeedSchema = z.infer<typeof feedSchema>;

export const registerListPacks = (server: McpServer) => {
  server.registerTool(
    "list_packs",
    {
      title: "List study packs",
      description:
        "List the study packs available in this feed. Returns the id, title, short description and last update of each pack. Use it when the user wants to know what they can study.",
      outputSchema: feedSchema,
      annotations: { readOnlyHint: true },
    },
    async () => {
      const { data } = await api.get<FeedSchema>("/feed.json");
      const feed = feedSchema.parse(data);

      return {
        content: [{ type: "text", text: JSON.stringify(feed, null, 2) }],
        structuredContent: feed,
      };
    },
  );
};
