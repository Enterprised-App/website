---
title: Build a social app on Enterprised with a ready template
description: Start a social media app with profiles, posts, photos, follows, likes, comments and notifications, then ask your coding agent to change it. What the template does and what it leaves out.
group: Developers
order: 18
lastReviewed: 2026-12-26
tags: [developers, template, social, projects]
---

You can ask your coding agent for a social app and start from a working one. The template has the parts every social app needs, with the safety rules already in place, so your agent changes a working app instead of writing one from nothing.

> [!NOTE]
> **Release status.** The template is in the `enterprised-sdk` repository and comes with the next release, which is not on npm yet. It is a starting point. Its backend has been run on a computer and tested. Its screens have not been checked in a browser yet, so look over the layout, the dark theme and installing it as an app before you rely on them, and it has not been used in a real app. The sign-in screen needs a hosted project, because built-in sign-in is a hosted service. Locally you can test everything except signing in.

## Start it

```sh
npx enterprised init --template social
npm i enterprised-sdk wrangler && (cd web && npm i)
npx enterprised dev          # the backend on your computer
cd web && npm run dev        # the app, in your browser
```

It writes an `AGENTS.md` that tells Claude Code, Codex or another agent how the template is laid out, the rules it must keep, and how to test a change. Deploy it with `npx enterprised deploy <project> --site web/dist --spa`. See [Build apps with the CLI](/docs/developers/build-apps-with-the-cli).

## What you get

- **Profiles** with a name, a handle, a bio and a photo, and people search.
- **Posts** with photos, a feed of people you follow that loads 20 at a time and updates live.
- **Follows, likes and saves**, and **comments** with replies.
- **@mentions and notifications**, with mark as read.
- **The app**: sign-in, profile set-up, feed, profile, post page, notifications and saved posts. It is written mobile first, with light and dark themes, set up to be installed as an app, and plain CSS.
- **Sign-in** through the project's [built-in email-code sign-in](/docs/developers/sign-in-for-your-apps).

## Safety rules it keeps

- Every change starts by finding out who is calling, from the sign-in and never from what the caller sends.
- You can delete only your own posts. A comment can be deleted by its writer or by the owner of the post, and its replies go with it. You can mark only your own notifications as read.
- Names, bios, posts and comments have length limits, and posting is limited to 5 posts and 10 comments a minute.
- A photo must be a real image, up to 5 MB.
- Following, liking and saving twice does nothing the second time.

A test in the template checks these rules, and the agent file tells your agent to add a test for each new change.

## What it leaves out

- Direct messages and view counts.
- Blocking and reporting, and removing someone else's post as a moderator.
- Push notifications. Notifications show inside the app.
- Google sign-in and passwords.
- Photos do not record who uploaded them, so a person who knows another photo's id could attach it to their own post.
- Counts on a profile are worked out by reading the rows, which is fine for hundreds of people and slow past that.

Ask your agent to add what you need. For a public app, add blocking and reporting before you invite people.

## Frequently asked questions

### Can I change how it looks?

Yes. The app is a normal Vite and React project in the `web` folder, so your agent can change the design, the words and the screens.

### Does it work for a niche community, like one for coffee lovers or gardeners?

Yes. Ask your agent to rename things and add the fields your community needs, such as a place or an equipment list on the profile.

### Where is my users' data?

In your project, in the tables you can see on its dashboard. See [Connect services to a project](/docs/developers/connect-services-to-a-project) if your app needs to call other services.
