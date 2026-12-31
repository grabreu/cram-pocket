import { expect, test, vi } from "vitest";
import server from "../index";

test("listing packs returns the feed", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
    Response.json({
      version: "https://jsonfeed.org/version/1.1",
      title: "Test feed",
      items: [
        {
          id: "bones",
          title: "Bones",
          content_text: "The main bones.",
          date_modified: "2026-12-31T12:00:00Z",
        },
      ],
    }),
  );

  const response = await server.fetch(
    new Request("http://localhost", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: { name: "list_packs", arguments: {} },
      }),
    }),
  );

  expect(response.status).toBe(200);
  expect(await response.text()).toContain("Bones");
});
