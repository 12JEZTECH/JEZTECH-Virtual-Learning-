# JEZTECH Virtual Learning

The latest published application source (Site version 80) is in `source/`. The older v19 ZIP is retained for reference. `SOURCE_VERSION.json` identifies the original source commit.

Live platform: https://jeztech-learning.jezreelch.chatgpt.site

[Join JEZTECH Learning — online classes and revision in Kenya](https://jeztech-learning.jezreelch.chatgpt.site/join)

Share this public invitation with learners, parents and schools. Registration approval and learning access conditions apply.

## Hosting compatibility

This application uses Vinext/React on Cloudflare Workers, a D1 database, R2 storage, and platform-managed ChatGPT identity. It is not a static site and cannot be deployed unchanged to Netlify or a standard Render Node/Python service.

A full move needs a verified identity provider and server-side session/role validation, D1/R2 adapter replacement or explicitly configured remote access, a backed-up and verified learner/payment data migration, payment callback configuration, LiveKit configuration, and end-to-end checks before switching traffic. Do not trust client-supplied identity headers. Do not put API secrets into frontend build variables.

The existing Render service points to the separate `12JEZTECH/jeztech-unified-system` repository, branch `jeztech-learning-production`; it is not the same implementation. This source publication does not replace that service or copy its database.

## Verification

The published version passed 328 tests, TypeScript checking and a production build before its original publication. This export preserves the tracked source files without runtime secrets, learner records, or payment data.

See `source/README.md` for application features and development guidance.

## Render entry address

The free static Render entry is https://jeztech-learning-portal.onrender.com . It opens the existing JEZTECH Site and keeps its login and data. `/clips/` opens the authenticated clip library. Every uploaded clip in the library has a protected link; copy or download all accessible links from Learning videos.

## School workspaces

School registration and login: https://jeztech-learning-portal.onrender.com/schools/ . School registration is pending platform-admin approval. School administrators invite verified-email members and manage school-scoped classes, enrolments, lessons, discussion and automatically marked assignments. Roles and composite database keys keep school data separate. Existing individual learning, live-media and global payment modules remain in their original portal; see `source/docs/school-tenancy.md` for module boundaries.

## Latest corrections

Version 74 bounds dashboard and school requests, gives each school list independent pagination, adds school-member name/email search and preserves typed work during refreshes. Save failures explain how to check whether a write succeeded before submitting again. Clipboard fallback permits manual invitation sharing.

## Lazy loading and payment recovery

Version 75 loads dashboard data for the selected section, defers lesson bodies and heavy classroom tools, bounds registration/payment requests and separates access status from optional provider checks. Repeated student-bound payment reviews and registration receipt claims recover the saved status without duplicate payment/audit records or additional access time. Native identity and administrator verification remain required.

## Receipt submission feedback

Version 76 shows validation and saved receipt confirmation beside the submit button, focuses the result for mobile users and accepts trimmed codes or standard confirmation SMS prefixes. Browser tests verified a local pending receipt and repeat submission returning the same record. No production test payments were created or verified.

## Sign-in recovery corrections

Version 77 pauses polling after an expired identity, prevents duplicate or stale dashboard reads, returns sign-in to the selected section and separates classroom sign-in recovery from tuition renewal. Inline tuition receipt confirmation follows verification status updates.

## Student class and subject choices

Version 78 replaces teacher selection in learner registration with validated class and subject choices. Approved selections enrol into matching teaching classes across subject teachers, preserving staff exemptions, removed enrolments and legacy registrations. Teachers/admins can create classes with an automatically available topic; school lesson preparation also includes topic selection. Migration 0047 is additive and preserves existing records. See source/docs/student-study-selection.md.

## Browser compatibility update

ES2020 application build, secure UUID and abort timeout fallbacks, and public browser help. OpenAI sign-in remains separately hosted and requires a supported browser.

## Search and sharing update

Public /join advertising page, canonical metadata, social preview image, sitemap and robots controls. Copyable advert and partner website link. Search engines decide indexing; no paid campaign or external directory submission is configured.
