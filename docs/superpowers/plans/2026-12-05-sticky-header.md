# Sticky Header Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Keep the site header visible at the top while the visitor scrolls through the homepage.

**Architecture:** Use CSS `position: sticky` on the existing header. Add a translucent dark backdrop, blur, and a subtle bottom border so the white header controls remain readable over every section. No JavaScript or markup changes are required.

**Tech Stack:** Static HTML, CSS, PowerShell smoke test, browser verification.

**Spec:** `docs/superpowers/specs/2026-12-05-ve-art-resort-redesign.md`

## Global Constraints

- Preserve the existing homepage text, structure, and booking behavior.
- Do not add dependencies or change JavaScript behavior.
- Header must remain usable on desktop and mobile widths.

## Review Focus

- Scroll position below the hero: header remains visible.
- Header readability over light sections: backdrop and contrast remain sufficient.
- Mobile width: header does not create horizontal overflow or cover the menu control.

### Task 1: Make the header sticky

**Files:**
- Modify: `styles.css`
- Test: `tests/static-prototype.test.ps1`

- [ ] Add a smoke-test assertion for the sticky header CSS and run it to verify it fails.
- [ ] Add the minimal sticky positioning and visual background rules to `.site-header`.
- [ ] Run the smoke test and verify it passes.
- [ ] Reload the local page, scroll down, and verify the header remains visible with no horizontal overflow.
