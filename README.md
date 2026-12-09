# Creepy Chronicles

Use the repository root for Cloudflare Pages Git integration. Connect the main branch, set the build command to `node build.mjs` and output directory to `dist`. Use Node 22 or later. Add creepychronicles.forum in Pages Custom domains once the zone is active. Verify HTTPS, the story links and /sitemap.xml before announcing the launch.

## Publishing with ChatGPT

**Mandatory:** Follow [PUBLISHING-AUDIT.md](PUBLISHING-AUDIT.md) before every new story. The production build rejects new stories missing the required image, audit record or technical checks. Do not bypass the gates.

Grant the GitHub connector access to this repository. For each approved post add one UTF-8 file at stories/lowercase-hyphenated-title.json on main. Copy the structure from stories/please-hold.json. Set publishedAt to the UTC release timestamp in YYYY-MM-DDTHH:mm:ssZ format at first publication and preserve it on edits. Choose the next unused numeric id, a unique title, a category from the first eight entries in doors.json, dread from 1 to 5, a boolean midnight flag and plain text paragraphs. Do not change old filenames. Check originality and proofread the ending. No forum accounts, comments or external content imports.

Run `node build.mjs` then `python3 -m http.server 8080 -d dist` for local review. The output is generated. Each connected production build refreshes the archive, rooms, story navigation, sitemap and RSS. Verify the published URL, canonical, story text and feed after deployment. Revert the offending commit if necessary. No scheduled posting is configured.

## Advertising

Leave adsterra.html empty until the domain is approved. Insert only the publisher-provided public responsive native banner markup for this domain. It appears once per page after the archive or story, never in the hallway. Review privacy disclosures, regional consent requirements and the actual script before enabling. Do not put account credentials in the repository. Test mobile layout and network requests on a preview. Remove the snippet to disable ads.
