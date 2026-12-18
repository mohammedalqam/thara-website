# R19 — integration delivery in qualification (not yet accepted)

- Phase R19, authorized by manager after R17 Qualified Preview acceptance; no R20/R21 authorization.
- Merge base e9727758196d5baf4c7067d2e361ce63a73c7506; parents PR34 2b081c10c5d6bd64b11adb0b638eb403d053f817 and PR35 b0d1a5d5bac517056bf86b3435e599f46e94616e. Actual merge 82371820d8ee7fe709c97c70b4e1c84392ae98c0. PR32 ea06acc2f48125d9da14b49e6149c9cc5f6c973e examined and architecture selectively adapted; stale pages not merged.
- Branch codex/r19-unified-integration; draft PR36; candidate a7bde11adf6202c3593eb28a737a2210df74177d. No merge/public deployment.
- See R19-CONFLICT-LOG.md, R19-ROUTES-AND-NAVIGATION.md, R19-N01-CONTRACT.md, R19-HANDOFF-TO-R20.md.
- DEC-R19-02 and DEC-R19-03: H10/H12 conditionally omitted in current preview. Keep original requirements; re-evaluate with real proof and story in R21. P01/P02 retained in qualified-preview scope; P05/P06 explicit drafts; P03 contextual; P04/P07 excluded.
- Actual attempt #50333236589 on 6be3e4ee: build/typecheck pass, lint failed six intentional native root anchors. Static export/HTTP 404 pass. Corrected scoped lint rationale and keyboard menu.
- Actual attempt #50333576707 on 1444fab2: build/typecheck/lint (0 errors/2 warnings)/4 unit pass, static export/HTTP 404 pass; fixture setup blocked by missing ffmpeg. Added explicit runner installation. This is not a browser regression pass.
- Actual attempt #50333854507 on e61f8e04: build/typecheck/lint/4 unit, regenerated fixtures, static export and 16 HTTP routes passed; browser install downloaded Chromium but shell quoting in executable path failed, so no E2E. Corrected shell quoting and capture locator. Static candidate encrypted artifact downloaded and unpacked. Local browser executable is absent, so local Chromium launch was blocked; this is not visual proof.
- Combined E2E, capture, visual inspection, full navigation video and final candidate decisions **pending**; exact candidate run 50334439935. Protected offline build expected instead of a public hosted preview. No protected live hosting project has been identified.
- Temporary home image regeneration uses recorded source and dimensions; original crop coordinates not archived, so bytes/crop not claimed identical. Final identity not verified. Preserve art direction and inspect regenerated visual evidence.

- Private offline preview checkpoint saved in owner Library: THARA_R19_PRIVATE_STATIC_PREVIEW.zip, SHA e61f8e04 source (a7bde11 workflow-only change); local-only server and static HTTP results included. This is not a public or hosted preview URL.
