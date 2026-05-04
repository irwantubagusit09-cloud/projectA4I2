# GitHub Issue Templates

This folder contains markdown templates for GitHub issues created during the project development.

## Purpose

These files are used as templates when creating issues via GitHub CLI (`gh issue create`) to maintain consistency and provide comprehensive issue descriptions.

## Files

- **backend-api.md** - Backend API integration requirements
- **expand-inventory.md** - Inventory expansion feature
- **fix-checkout-errors.md** - Checkout page bug fixes
- **pdf-download.md** - PDF document download feature
- **pearl-comparison.md** - Pearl comparison tool feature
- **pearl-details.md** - Dynamic pearl details page enhancement
- **production-readiness.md** - Production deployment checklist
- **qa-testing.md** - QA testing and verification sprint
- **qr-scanner-camera.md** - QR scanner with camera integration
- **qr-tracking.md** - QR tracking basic feature
- **search-filter.md** - Search and filter functionality
- **shopping-cart.md** - Shopping cart implementation

## Usage

```bash
# Example: Create a new issue from template
gh issue create --title "Issue Title" --body-file docs/github-issues/.github-issue-template-name.md --label enhancement
```

## Notes

- These files follow GitHub-flavored markdown format
- Include task checklists, acceptance criteria, and technical requirements
- Regularly updated during project lifecycle
