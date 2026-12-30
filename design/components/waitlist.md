---
id: waitlist
version: 1.0.0
lifecycle: interim
---

# Waitlist

## 1. Requirements

## 2. Rules and reasons

One thing on the screen at a time, on the left edge of the same column, so the eye stays where it is. The questions and
their answers are authored; the names of the questions are the server's (experience, role, company, sites, tools).

The page never sees the Adobe token: signin.stardust.style gives it a session of the waitlist's server, kept for the tab
for an hour. The answers stay in the tab until they are sent, so a sign-in that ends loses nothing. Somebody who is on the
list already sees the last screen.

On this computer the page asks a local server and a stand-in for the sign-in: `npm run waitlist:dev` in
its repository.

Authoring rows: the comment at the top of `blocks/waitlist/waitlist.js`.
