---
title: Assistant: Claude and Codex
description: Chat with Claude or Codex about your store from its admin, and let it edit your theme and products.
group: Developers
order: 0.5
lastReviewed: 2026-12-03
tags: [developers, claude, codex, ai]
---

Every store has an **Assistant** page in its admin. Connect Claude, Codex or both, then ask questions about your store or have the assistant make changes for you. Replies stream in as they're written, and you can see each file the assistant reads or edits.

## Connect an assistant

1. In your store's admin, click **Assistant** in the sidebar.
2. Click **Connect Claude** or **Connect Codex**.
3. Click **Open Claude to create a key** or **Open OpenAI to create a key**. The console opens in a new tab.
4. Create an API key there and copy it.
5. Paste it into **Paste your API key** and click **Connect**.

Enterprised checks the key before saving it. The key is stored encrypted and used only by this store's Assistant page. Usage is billed to your own Claude or OpenAI account. To remove a key, click **Disconnect** on the Assistant page.

If you connect both, switch between them at the top of the page. Each keeps its own conversation.

## Ask and Build

- **Ask** reads your store but never changes it. Use it for questions like "How do customers pay at checkout?"
- **Build** can edit your store's files. Changes are saved but go live only when you click **Publish**, or ask the assistant to publish.

Click **Stop** to end a reply early, and **New chat** to start over. Your conversation stays in this browser.

> [!NOTE]
> Assistants can make mistakes. Open your store's preview and check a change before you publish it.

## Work from your own tools

To use Claude Code or another agent instead, connect the [MCP server](/docs/developers/mcp-server).
