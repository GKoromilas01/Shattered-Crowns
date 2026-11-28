# v0.70 CI repair — 28 November 2026

Failed run 46161550175 identified two test-fixture assumptions after new Needs and Parade behavior. The phone fixture now scrolls the real inspector into actual overlap with the Pause card, retaining both overlap and hit-testing assertions. The envoy fixture acknowledges its legitimately earned parade before measuring elapsed time; native pause/hidden state assertions remain intact. No game runtime, assets, ZIP or version changed.

Validation: both original failures reproduced before repair; both changed browser test files passed all 11 cases (/tmp/v070-ci-fix-files.txt). Pipeline and failure-reporting tests passed 24/24. Existing JSONL failure events now appear in GitHub annotations without weakening verification/publishing gates. Full remote CI remains to be rerun on the repair commit; local targeted success is not full CI approval.

Sand Labs currently links to hosted 0.70 development bytes; protected game release remains 0.66. One latest launch per app; experimental builds ZIP only. Claude/owner retain game merges and protected releases. Never describe historical Pitch Lab SQL saving as verified without server evidence.
