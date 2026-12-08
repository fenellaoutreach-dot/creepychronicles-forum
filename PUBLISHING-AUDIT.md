# Mandatory story publishing audit — v1

No new story may be published until every pre-publication gate passes in sequence. Fix and repeat a failed gate; never skip or fabricate evidence. Existing 17 stories are grandfathered for length/image/audit metadata only; their technical output is still checked. Daily target remains two original stories, not a reason to bypass quality. All seven marketing markets remain US, CA, AU, NZ, CH, NO, DE; advertising remains worldwide and the existing implementation must not be altered in a story-only batch.

## Gate 1 — research
- unique concept
- search intent and primary/secondary keywords
- country relevance and real-world facts verified
- existing archive compared for duplication
- seasonal relevance assessed

## Gate 2 — editorial
- complete original English fiction
- opening hook and pacing
- consistent character motivations and timeline
- sensory detail and natural dialogue
- escalation and satisfying ending
- no filler, repetitive AI phrasing or accidental plot holes
- full proofreading and clear fiction label

## Gate 3 — seo
- unique title and meta description
- descriptive slug and natural keywords
- one H1, canonical, schema and social metadata
- three relevant related stories and correct category

## Gate 4 — visual
- unique relevant premium image
- rights and provenance verified
- image inspected for blur, gore and cropping
- optimized WebP/AVIF and descriptive alt text

## Gate 5 — preview
- desktop and mobile preview reviewed
- reading time, dread, category and hallway navigation checked
- no broken links, images, overflow or script errors
- ad placements and device visibility checked; no duplicate ad IDs or accidental-click design
- working theme, country and ad settings unchanged

## Gate 6 — release
- candidate build and sitemap/feed passed
- existing pages and URLs preserved
- pre-publish audit evidence recorded

## Required record and scoring
New story JSON must include image {src, alt, rights, width, height} and audit {version:1,targetCountry,primaryKeyword,secondaryKeywords,stages,scores}. Each stage has {status:"PASS",evidence:"specific observations and actual verification"}. Record actual research sources, comparison titles, editorial findings/revisions, image provenance and visual review, preview checks and build evidence. Do not claim automated checks prove subjective quality; scores are editorial judgments. Score components: {"originality":20,"suspense":25,"charactersEnding":15,"language":10,"seo":10,"visual":10,"technical":10}. Minimum total 90; any critical failure blocks regardless of score. Word count 900–1500 regular, 1500–2500 premium. Image file assets/story-images/<slug>.webp or .avif, 1000x500 minimum declared, 600 KB max, actual dimensions visually/technically verify. No copied Reddit/creepypasta, fabricated true events, padding, duplicate stories or images. 

## Execution order
1. Read this file and current archive, confirm main SHA and preserve current adsterra.html, functions/api/ad-mode.js, hallway and existing URLs.
2. Research, draft, edit, prepare image, score and record evidence for all stages. Build candidate locally or in preview using node build.mjs. Review candidate desktop and mobile; test ads using mock/stub network in preview to avoid generating artificial impressions. Check candidate output and correct failures before main update. If a mandatory preview check cannot be performed, do not publish; report exact blocker.
3. Only after preflight passes, publish source, image and audit record in one batch using expected branch SHA. Do not alter existing ad settings or theme in a story-only commit. Cloudflare build runs the same machine gates; failure stops deployment. Never falsely mark a check as passed.
4. After deployment verify live HTTP 200, canonical, full story and image, category/home navigation, sitemap/RSS, layout and eligible ads (ordinary browser verification, no artificial clicks/impressions). Search Console and CWV when accessible. If inaccessible record NOT VERIFIED; do not call deployment or ads confirmed. Correct critical regressions or revert the offending batch safely.
5. Report title, category, word count, score breakdown, target keyword/country, audit stages, URL, commit, build, live deployment, image, sitemap and actual ads status. Promote with relevant free methods only; no spam.

## Enforcement limits
The build enforces measurable source and output checks and required recorded reviews, not whether a subjective review is truthful. A browser preview, image inspection, independent live HTTP verification and real ad fill require actual access. Do not substitute simulations for live checks. No existing story is silently rewritten by this change.

## Mandatory recovery and completion loop
- Never end a publishing run merely because the first attempt, an audit stage, a build, or a verification fails. Identify the root cause, correct it, repeat the failed check, then rerun dependent checks and final regression audit in sequence.
- Use available authorized alternative tools or workflows, retry transient failures with bounded backoff, and reduce batch size or split work where useful. Resolve all actionable issues within the current run. Do not bypass the audit, disable advertising, change unrelated settings, create artificial ad impressions, or fabricate evidence to make a run appear successful.
- Mark COMPLETE only when all required checks and actual live publication verification have passed. If a hard platform limit, unavailable permissions, inaccessible service or other genuine external blocker prevents further safe progress after reasonable retries and alternatives, preserve draft/checkpoint and exact remaining checks; mark BLOCKED or NOT VERIFIED, never COMPLETE. Resume from the checkpoint on the next authorized run before starting new work. Do not loop indefinitely or promise background execution outside the scheduled task.
