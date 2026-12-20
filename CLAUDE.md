# node-red-contrib-boolean-logic-ultimate — notes for Claude

## Documentation: its home is www.maxsupervibe.com

Since 2026-11-26 the documentation of this project lives on Massimo's website, https://www.maxsupervibe.com/docs/boolean-logic-ultimate/ (English), next to the help of all his other nodes (index: https://www.maxsupervibe.com/docs/). Manage it there:

- The text is written in this repo, in docs/: `documentation.md` is the overview (install, the list of nodes by group, shared settings, Cerebrum), and every node has its own page, `docs/<node>.md` (since 2026-12-20), served at `/docs/boolean-logic-ultimate/<node>/`. Each node page starts with front matter: `group` (its heading in the site's side menu: Logic and routing, Timing, Values and numbers, Tools and helpers) and `description` (the page's meta description). The menu follows the order in which `documentation.md` links the pages, so a new node needs a page and a row in the overview's table. Each node's editor links its page ("Help online" and the end of the help text). The pages were written from the code, not from the old README: check the code when you change a node, and update its page with it. The website (repo SaccaniLiveStudioStack/SaccaniWebsite) copies it at every deploy with `scripts/sync-readme-docs.mjs`; after a change, publish it with `npm run deploy` in SaccaniWebsite and check the page on the site.
- The README stays a short introduction with the link to the site: write new documentation in the files above, not in the README.
- When linking to the documentation (README, node help, changelog, issues), use the www.maxsupervibe.com addresses, never supergiovane.github.io.
