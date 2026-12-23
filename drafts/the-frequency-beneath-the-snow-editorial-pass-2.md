# The Frequency Beneath the Snow — Editorial Pass 2

**Branch:** draft/the-frequency-beneath  
**Scope:** Read the current draft from the branch and compare its premise/phrasing against indexed production-repository matches. This is an editorial checkpoint, not release approval.

## Verified in this pass

- Draft file: drafts/the-frequency-beneath-the-snow.md
- Title: The Frequency Beneath the Snow
- Category stated in draft: Paranormal
- Approximate body length: 1,475 whitespace-separated words after excluding the title and metadata lines. The production gate independently counts the final JSON paragraphs, so this is a draft estimate, not a build result.
- 90 text blocks separated by blank lines in the Markdown draft; the JSON paragraph structure must be normalized before release.
- Exact GitHub code searches for the title, “North Vale Relay Station”, and “The new operator has arrived” returned no indexed matches. This is a narrow indexed search, not a full semantic/archive duplicate audit.

## Editorial findings to resolve

1. **Clarify the recorder time-loop.** Mara asks how Elias recorded the warning; he answers “Tomorrow.” The later explanation says the transmission predicted his arrival and the recorder, but the mechanism is intentionally paradoxical and currently under-explained. Add one concise clue that the recorder's recording is being received from a future event, without explaining away the mystery.
2. **Clarify the sealed passage.** The story says the trench was sealed after the previous operator and that the hatch was welded shut, yet the lower door handle turns and the presence reaches the corridor. Establish that the seal blocks the physical passage, not the voice/entity, so the rules feel deliberate.
3. **Preserve the ending's escalation.** The returned logbook page and the new operator's mother's voice are a strong final turn. Avoid adding an explanatory paragraph after the final three knocks.
4. **Normalize paragraph structure for JSON.** The Markdown has many single-line dialogue/action blocks. Combine only where rhythm benefits; retain intentional short beats. The build requires a non-empty array of plain-text paragraphs.
5. **Proofread punctuation and continuity after conversion.** Recheck the final JSON body rather than treating this Markdown pass as final copy-editing.

## Release gates still open

- Full archive-wide title/body/summary comparison.
- Final editorial score >=90 with defensible evidence.
- Keyword research and source log for the selected target audience.
- Unique cover image uploaded at assets/story-images/the-frequency-beneath-the-snow.webp; the local candidate image is not yet confirmed in the repository.
- Production-format JSON with unused numeric ID and UTC publishedAt timestamp.
- All six audit stages with substantive evidence; preview and release cannot be marked PASS before an actual build, visual review and deployed-page verification.
- Build, sitemap/feed, internal-link, canonical, image and desktop/mobile preview checks.
- Live deployment verification.

**Status: DRAFT ONLY — DO NOT MERGE OR ANNOUNCE AS PUBLISHED.**
