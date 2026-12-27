# SplitLocal Bug Audit

Authoritative audit status as of 2026-12-27. This report replaces duplicated historical snapshots; only current findings and concise evidence for previously fixed findings are retained.

## Summary

| ID | Severity | Area | file:line | Status |
|---|---|---|---|---|
| AUDIT-01 | Medium | Money input validation | `src/lib/money.ts:27-29` | Fixed — commit `8fd33f2`; test `parseDecimalToMinor rejects inputs with more than two decimal places` |
| AUDIT-02 | High | Dependency security | `package.json:15-63`, `package-lock.json` | Open |
| AUDIT-03 | Medium | Money allocation | `src/domain/allocation.ts:28-42` | Fixed — commit `b102a5f`; test `conserves a safe-integer total when proportional weights cause floating-point rounding` |
| AUDIT-04 | Medium | Settlement input precision | `src/pages/SettleUp.tsx:53,155` | Fixed — commit `ec221af78e8208e73f8c3ab3e80ca997e2a01b12`; test `formats safe-integer minor units for an amount input without losing a cent` |
| AUDIT-05 | Medium | WhatsApp reminder eligibility | `src/lib/whatsapp.ts:190-196` | Fixed — commit `91591600513d72a7a014dc9c9a4f237b46d37ec6`; test `does not open or log a reminder when the friend does not owe money` |
| AUDIT-06 | Medium | WhatsApp reminder confirmation | `src/pages/Friends.tsx:143`, `src/components/person/PersonBalanceSummary.tsx:98` | Fixed — commit `5e4790b97ae18b6887dc4085f6651b3155b20551`; tests for confirmation and decline |
| AUDIT-07 | Low | Stale excluded test | `tests/notifications.test.mjs:4` | Open |

## Findings

### AUDIT-02 — Vulnerable production dependency tree

- **Description:** `npm audit --omit=dev` reports 14 vulnerabilities: 2 critical, 4 high, 7 moderate, and 1 low. Affected dependency families include Vite, React Router, Zod, cross-spawn, es-toolkit, fast-uri, glob/minimatch, semver, serialize-javascript, and terser.
- **Reproduction:** Run `npm audit --omit=dev`; it exits 1 and reports the vulnerable package ranges.
- **Root cause:** The lockfile resolves affected dependency versions; some fixes require a forced/major update (`glob`/`minimatch`, `zod`).
- **Impact:** Vulnerable code remains in the install/build graph; advisories include critical command injection and development-server RCE, as well as high-severity issues.
- **Fix:** Pending safe updates and verification.
- **Regression check:** `npm audit --omit=dev` must exit 0.

### AUDIT-07 — Obsolete test imports a nonexistent notifications module

- **Description:** An old standalone Node test under `tests/` imports a missing module and does not belong to the current Vitest suite. Its assertions mention the former product name “FinTrack” and use floating-point amount values.
- **Reproduction:** `node --test tests/notifications.test.mjs` exits 1 with `ERR_MODULE_NOT_FOUND` for `src/lib/notifications.ts`. `vitest.config.ts` explicitly excludes `tests/**`, so the regular 98-test run does not exercise this test.
- **Root cause:** The stale test file was left behind after the notification implementation was removed or renamed.
- **Impact:** The repository contains a test that fails when run directly and contributes an unresolved import to Knip output; it gives a misleading impression of tested product behavior.
- **Fix:** Pending removal of the obsolete test artifact; no notification feature will be added.
- **Regression check:** The direct test command must no longer discover/run this obsolete file, and the unresolved-import warning must disappear from Knip.

### Previously fixed findings

AUDIT-01, AUDIT-03, AUDIT-04, AUDIT-05, and AUDIT-06 are retained because their regressions are independently described in the earlier audit record. Their fixes and tests are present in the current source tree. No further change is planned for them unless a regression is found.

## Initial Stage 1 checks

Commands below were run after `npm ci` completed successfully. Empty output means the command emitted no stdout/stderr; the exit code is shown separately.

### `npx tsc -b --noEmit`

```text
[no output; exit 0]
```

### `npx eslint .`

```text
[no output; exit 0]
```

### `npx knip; echo "knip exit: $?"`

```text
Unused files (10)
seed-measure.ts
src/components/ui/avatar.tsx
src/components/ui/badge.tsx
src/components/ui/drawer.tsx
src/components/ui/navigation-menu.tsx
src/components/ui/scroll-area.tsx
src/components/ui/sheet.tsx
src/components/ui/skeleton.tsx
src/components/ui/table.tsx
test_ensureme.ts
Unused dependencies (3)
@hookform/resolvers  package.json:17:6
framer-motion        package.json:23:6
react-hook-form      package.json:28:6
Unused devDependencies (4)
clsx            package.json:45:6
shadcn          package.json:54:6
sharp           package.json:55:6
tailwind-merge  package.json:56:6
Unlisted dependencies (1)
glob  src/__tests__/no-stubs.test.ts:4:26
Unresolved imports (1)
../src/lib/notifications.ts  tests/notifications.test.mjs:4:35
Unused exports (47)
ErrorBoundary                  class     src/components/ErrorBoundary.tsx:15:14
PersonActivityFeed             function  src/components/person/PersonActivityFeed.tsx:22:17
PersonHeader                   function  src/components/person/PersonHeader.tsx:21:17
AlertAction                              src/components/ui/alert.tsx:75:47
buttonVariants                           src/components/ui/button.tsx:57:18
CardFooter                               src/components/ui/card.tsx:97:3
CardAction                               src/components/ui/card.tsx:99:3
ChartLegend                              src/components/ui/chart.tsx:368:3
ChartLegendContent                       src/components/ui/chart.tsx:369:3
ChartStyle                               src/components/ui/chart.tsx:370:3
ConfirmDialog                  function  src/components/ui/ConfirmDialog.tsx:23:17
CurrencyIcon                   function  src/components/ui/CurrencyIcon.tsx:7:17
DialogClose                              src/components/ui/dialog.tsx:149:3
DialogOverlay                            src/components/ui/dialog.tsx:154:3
DialogPortal                             src/components/ui/dialog.tsx:155:3
DialogTrigger                            src/components/ui/dialog.tsx:157:3
DropdownMenuPortal                       src/components/ui/dropdown-menu.tsx:253:3
DropdownMenuGroup                        src/components/ui/dropdown-menu.tsx:256:3
DropdownMenuLabel                        src/components/ui/dropdown-menu.tsx:257:3
DropdownMenuCheckboxItem                 src/components/ui/dropdown-menu.tsx:259:3
DropdownMenuRadioGroup                   src/components/ui/dropdown-menu.tsx:260:3
DropdownMenuRadioItem                    src/components/ui/dropdown-menu.tsx:261:3
DropdownMenuSeparator                    src/components/ui/dropdown-menu.tsx:262:3
DropdownMenuShortcut                    src/components/ui/dropdown-menu.tsx:263:3
DropdownMenuSub                           src/components/ui/dropdown-menu.tsx:264:3
DropdownMenuSubTrigger                    src/components/ui/dropdown-menu.tsx:265:3
DropdownMenuSubContent                    src/components/ui/dropdown-menu.tsx:266:3
PopoverDescription                        src/components/ui/popover.tsx:83:3
PopoverHeader                             src/components/ui/popover.tsx:84:3
PopoverTitle                              src/components/ui/popover.tsx:85:3
SelectGroup                               src/components/ui/select.tsx:190:3
SelectLabel                               src/components/ui/select.tsx:192:3
SelectScrollDownButton                    src/components/ui/select.tsx:193:3
SelectScrollUpButton                      src/components/ui/select.tsx:194:3
SelectSeparator                           src/components/ui/select.tsx:195:3
tabsListVariants                          src/components/ui/tabs.tsx:79:52
Tooltip                                   src/components/ui/tooltip.tsx:63:10
TooltipTrigger                            src/components/ui/tooltip.tsx:63:19
TooltipContent                            src/components/ui/tooltip.tsx:63:35
SplitLocalDB                   class     src/db/db.ts:15:14
updateExpense                  function  src/db/repositories.ts:32:23
getActiveExpensesByGroupId     function  src/db/repositories.ts:220:23
getActiveSettlementsByGroupId  function  src/db/repositories.ts:343:23
getPersonByPhone               function  src/db/repositories.ts:354:23
seedSampleData                 function  src/db/repositories.ts:506:23
MONTH_SHORT                              src/lib/date.ts:104:23
formatWhatsAppDate             function  src/lib/whatsapp.ts:6:17
Unused exported types (1)
ConfirmDialogProps  interface  src/components/ui/ConfirmDialog.tsx:11:18
Duplicate exports (6)
ErrorBoundary|default         src/components/ErrorBoundary.tsx
PersonActivityFeed|default    src/components/person/PersonActivityFeed.tsx
PersonHeader|default          src/components/person/PersonHeader.tsx
ConfirmDialog|default         src/components/ui/ConfirmDialog.tsx
CurrencyIcon|default          src/components/ui/CurrencyIcon.tsx
knip exit: 1
```

### `npx vitest run --reporter=verbose`

```text
(!) Your Vite config uses features that are unsupported by configLoader: 'native', which is planned to become the default in a future major version of Vite:
  - __dirname (vitest.config.ts:14:25). Use import.meta.dirname instead
Set VITE_CONFIG_NATIVE_IGNORE_WARNING=true to suppress this warning.

RUN  v5.0.3 /home/runner/work/Expense_Tracker/Expense_Tracker

✓ src/domain/__tests__/ledger.test.ts > ledger > computes correct balances for a simple equal split expense 3ms
✓ src/domain/__tests__/ledger.test.ts > ledger > computes correct balances with multi-payer 1ms
✓ src/domain/__tests__/ledger.test.ts > ledger > computes correctly after a partial settlement 0ms
✓ src/domain/__tests__/ledger.test.ts > ledger > ignores deleted expenses and settlements 1ms
✓ src/domain/__tests__/ledger.test.ts > ledger > simplifyDebts > simplifies debts efficiently 0ms
✓ src/domain/__tests__/ledger.test.ts > ledger > simplifyDebts > handles multiple currencies separately 0ms
✓ src/domain/__tests__/ledger.test.ts > ledger > property test: 1,000 randomized ledgers > always maintains zero sum invariant 23ms
✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > computes correct balances for A pays for B 1ms
✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > settles pairwise balance 1ms
✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > ignores unrelated third-party expenses 1ms
✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > computeBalances does not throw on imbalanced data and logs a warning (C2) 3ms
✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > getExpensePairwiseImpact distributes shares without rounding artifacts using largest remainder (L1) 1ms
✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > buildReminderMessage - Two dates with two entries and one entry, exact expected string 26ms
✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Date conversion: 2026-01-05 becomes 5 Jan 26, with no off-by-one in UTC-8 or UTC+14 1ms
✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Entries before a zero balance point are excluded 1ms
✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > A payment appears as a negative line, and the total matches the screen balance 1ms
✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > When a transaction ties the balance to zero, that tying transaction is included in the message 1ms
✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Zero and negative balance builds correctly 1ms
✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Long list truncates, keeps the newest dates, and the total still covers everything 13ms
✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Unknown template variables do not leak raw placeholders 1ms
✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Formats 11 Oct 26 date, +/- amounts with [what for], and directional totals 1ms
✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Emoji, "&", "#" and newlines in descriptions survive URL encoding in buildWhatsAppUrl 0ms
✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > sendWhatsAppReminder logic > logs exactly one reminder immediately 6ms
✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > sendWhatsAppReminder logic > does not open or log a reminder when the friend does not owe money 1ms
✓ src/db/__tests__/repositories.test.ts > repositories > creates and retrieves an expense 15ms
✓ src/db/__tests__/repositories.test.ts > repositories > fails to create an expense if invariants are violated 4ms
✓ src/db/__tests__/repositories.test.ts > repositories > soft deletes an expense 11ms
✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to linked refund expenses and restores both on undo 32ms
✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to linked refund settlements when parent expense is deleted 16ms
✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to refund settlements when parent settlement is deleted 26ms
✓ src/db/__tests__/repositories.test.ts > repositories > resets database to clean slate or sample data 14ms
✓ src/db/__tests__/repositories.test.ts > repositories > createRefundForExpense correctly assigns payers and shares summing to amountMinor (C1) 3ms
✓ src/db/__tests__/repositories.test.ts > repositories > getActiveExpenses excludes soft-deleted items (H3) 4ms
✓ src/db/__tests__/repositories.test.ts > repositories > restoreExpense throws when trying to restore child refund whose parent is deleted (M4) 7ms
✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > equal split spend equals my share 4ms
✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > I paid but am not a participant is excluded 1ms
✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > deleted and settlements excluded 0ms
✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > two currencies separate 0ms
✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > 2026-01-31 vs 2026-02-01 land in different months 1ms
✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > category totals sum exactly to the period total 13ms
✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > empty period has no NaN 1ms
✓ src/__tests__/backup.test.tsx > Backup Import/Export > merge twice gives no duplicates 504ms
✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > an existing DB with only "Raj" gets a Me after startup 36ms
✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > two concurrent startups create exactly one Me 7ms
✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > duplicate Me rows are merged with their data repointed 11ms
✓ src/__tests__/backup.test.tsx > Backup Import/Export > Replace with a corrupt file leaves data untouched 119ms
✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > the Add Expense form renders Me checked and selected on open 300ms
✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > "Biryani 100, Me paid, split Me and Raj" gives Raj a balance of 50 owed to me 52ms
✓ src/__tests__/backup.test.tsx > Backup Import/Export > a backup containing a Me, merged into a DB that has its own Me, results in exactly one Me 330ms
✓ src/__tests__/activityAndSettlementReset.test.tsx > Activity Share View and Friend Settlement Reset > Feature 1: Activity Tab (My Share & User Transactions) > shows user share by default and filters to transactions involving user 415ms
✓ src/__tests__/activityAndSettlementReset.test.tsx > Activity Share View and Friend Settlement Reset > Feature 2: Friend Section (Amount to be Settled & Reset after Settlement) > shows Amount to be Settled and resets subcards after settlement 114ms
✓ src/db/__tests__/backup.test.ts > Backup and restore logic > exports, wipes, and imports with identical data 45ms
✓ src/db/__tests__/backup.test.ts > Backup and restore logic > JSON backup round trip preserves descriptions starting with = + - @ 3ms
✓ src/db/__tests__/backup.test.ts > Backup and restore logic > deduplicates duplicate phone numbers in people to avoid ConstraintError 6ms
✓ src/__tests__/backup.test.tsx > Backup Import/Export > a newer schemaVersion is rejected with a clear message 83ms
✓ src/domain/__tests__/allocation.test.ts > allocateLargestRemainder > conserves a safe-integer total when proportional weights cause floating-point rounding 16ms
✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits exactly among 3 equal parts (100 -> 34, 33, 33) 1ms
✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits 1 paisa among 3 people 0ms
✓ src/domain/__tests__/allocation.test.ts > calculateShares > calculates percentage accurately and assigns remainders 1ms
✓ src/domain/__tests__/allocation.test.ts > calculateShares > throws on exact split if total does not match 4ms
✓ src/domain/__tests__/allocation.test.ts > calculateShares > accepts exact splits that match exactly 0ms
✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits using shares accurately 1ms
✓ src/__tests__/backup.test.tsx > Backup Import/Export > export then import into an empty DB gives identical balances 425ms
✓ src/domain/__tests__/property.test.ts > property test: 1,000 randomized ledgers (fixed seed) > always maintains zero sum invariant 22ms
✓ src/lib/__tests__/money.test.ts > formatMoney > formats safe-integer minor units for an amount input without losing a cent 3ms
✓ src/lib/__tests__/money.test.ts > formatMoney > formats exactly 0 25ms
✓ src/lib/__tests__/money.test.ts > parseDecimalToMinor > rejects inputs with more than two decimal places 1ms
✓ src/lib/__tests__/money.test.ts > formatMoney > formats 1 minor unit 1ms
✓ src/lib/__tests__/money.test.ts > formatMoney > formats 99 minor units 0ms
✓ src/lib/__tests__/money.test.ts > formatMoney > formats 100 minor units 0ms
✓ src/lib/__tests__/money.test.ts > formatMoney > formats 10000000 minor units as 1,00,000.00 1ms
✓ src/lib/__tests__/money.test.ts > formatMoney > formats negative amounts 0ms
✓ src/lib/__tests__/money.test.ts > formatMoney > formats non-INR currency 1ms
✓ src/lib/__tests__/money.test.ts > formatMoney > formats large non-INR currency with standard 3-digit grouping 1ms
✓ src/lib/__tests__/money.test.ts > formatMoney > WhatsApp amount string equals on-screen string 1ms
✓ src/lib/__tests__/import.test.ts > CSV and parsing logic > parses CSV with commas and quotes inside fields 3ms
✓ src/lib/__tests__/import.test.ts > CSV and parsing logic > protects against formula injection in exports and is idempotent 1ms
✓ src/lib/__tests__/phone.test.ts > phone normalization > normalizes +91 numbers correctly 2ms
✓ src/lib/__tests__/phone.test.ts > phone normalization > rejects invalid numbers 0ms
✓ src/__tests__/reminderConfirmation.test.tsx > WhatsApp reminder confirmation > logs a reminder only after explicit user confirmation 565ms
✓ src/__tests__/reminderConfirmation.test.tsx > WhatsApp reminder confirmation > does not log a reminder when the user declines confirmation 161ms
✓ src/__tests__/dashboardCurrency.test.tsx > Dashboard Currency (H1) > renders configured USD currency symbol instead of hardcoded INR 260ms
✓ src/db/__tests__/transactions.test.ts > Dexie Database tests > rolls back a multi-record transaction completely if an error is thrown 29ms
✓ src/lib/__tests__/utils.test.ts > generateId > generates a valid UUID v4 using native crypto.randomUUID 9ms
✓ src/lib/__tests__/utils.test.ts > generateId > generates unique IDs across successive calls 1ms
✓ src/lib/__tests__/utils.test.ts > generateId > falls back to crypto.getRandomValues when crypto.randomUUID is not a function (e.g. non-secure HTTP / LAN) 2ms
✓ src/lib/__tests__/utils.test.ts > generateId > falls back to RFC4122 v4 generator when crypto is completely undefined 1ms
✓ src/__tests__/no-stubs.test.ts > Stub-proofing > scans all src files for stubs and alerts 30ms
✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > does not have off-by-one errors across timezones 3ms
✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > formats YYYY-MM-DD to unambiguous DD-MM-YYYY 1ms
✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > preserves existing DD-MM-YYYY 0ms
✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > formats ISO timestamps to DD-MM-YYYY 1ms
✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > normalizes DD-MM-YYYY to ISO YYYY-MM-DD for DB storage 0ms
✓ src/db/__tests__/migration.test.ts > Database Migration and Upgrade Events > handles blocked upgrades when another tab is open 3ms
✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders children when no error occurs 56ms
✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > catches render error and displays fallback UI 44ms
✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders custom fallback if provided 5ms
✓ src/__tests__/layout.test.tsx > App Layout Navigation > renders all nav items and settings at both widths 332ms

Test Files  22 passed (22)
Tests  98 passed (98)
Start at 15:50:21
Duration 7.49s (environment 33%, import 29%, tests 24%, transform 8%, setup 4%, worker 1%)
Import 99 modules were evaluated 256 times · 5.25s total, 29% of tracked time
~526ms faster with isolate: false — shared modules are evaluated once per worker instead of once per file
learn more: https://vitest.dev/guide/improving-performance#test-isolation
```

### `npm run build; ls -la dist`

```text
> splitlocal@0.0.0 build
> tsc -b && vite build

(!) Your Vite config uses features that are unsupported by configLoader: 'native', which is planned to become the default in a future major version of Vite:
  - __dirname (vite.config.ts:74:25). Use import.meta.dirname instead
Set VITE_CONFIG_NATIVE_IGNORE_WARNING=true to suppress this warning.
vite v8.3.4 building client environment for production...
transforming...
✓ 3008 modules transformed.
rendering chunks...
computing gzip size...
dist/registerSW.js                          0.13 kB
dist/manifest.webmanifest                   0.56 kB
dist/index.html                             1.30 kB │ gzip:   0.58 kB
dist/assets/index-f3H0ZoJ0.css             74.79 kB │ gzip:  13.81 kB
dist/assets/rolldown-runtime-hePW80VL.js    0.71 kB │ gzip:   0.42 kB
dist/assets/db-CPEqVTd7.js                 96.50 kB │ gzip:  31.76 kB
dist/assets/vendor-B10xaJoN.js            218.48 kB │ gzip:  70.26 kB
dist/assets/charts-DhEYLbmZ.js            397.80 kB │ gzip: 113.88 kB
dist/assets/index-C1tlCMWM.js             606.58 kB │ gzip: 174.98 kB

[plugin builtin:vite-reporter]
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust build.chunkSizeWarningLimit to change this warning via build.chunkSizeWarningLimit.
✓ built in 1.32s

PWA v1.3.0
mode      generateSW
precache  20 entries (2914.81 KiB)
files generated
  dist/sw.js
  dist/workbox-9c191d2f.js
```

`ls -la dist` also completed with exit 0; the generated directory contained the PWA service worker, manifest, icons, and bundled assets.

### `grep -rnEi "TODO|FIXME|coming soon|not implemented|alert\\(|confirm\\(|prompt\\(" src`

```text
src/components/ui/ConfirmDialog.tsx:54:              await onConfirm();
src/components/ui/alert.tsx:21:function Alert({
src/components/WelcomeModal.tsx:40:      setInstallPrompt(e as BeforeInstallPromptEvent);
src/components/WelcomeModal.tsx:60:        setInstallPrompt(null);
src/__tests__/no-stubs.test.ts:16:      if (/TODO|FIXME|coming soon|not implemented/i.test(line)) return true;
```

### `grep -rnE "as any|@ts-ignore|dangerouslySetInnerHTML|parseFloat|toFixed|fetch\\(|XMLHttpRequest|WebSocket|supabase|axios|console\\.log" src`

```text
src/lib/__tests__/utils.test.ts:26:      getRandomValues: (arr: Uint8Array) => originalCrypto.getRandomValues(arr as any),
src/pages/Settings.tsx:166:    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
```

### Additional dependency check: `npm audit --omit=dev`

```text
# npm audit report

cross-spawn  7.0.0 - 7.1.0
Severity: critical
cross-spawn: Command injection on Windows when spawning batch files - https://github.com/advisories/GHSA-ghv9-86vm-4v8m
cross-spawn: Argument injection on Windows via backslashes before a double quote - https://github.com/advisories/GHSA-m6qr-m48x-3xhh
cross-spawn: Command injection on Windows when the command is not a plain program name or path - https://github.com/advisories/GHSA-w3gc-668g-rf8f
fix available via `npm audit fix`
node_modules/cross-spawn

es-toolkit  >=1.26.0 <1.53.1
Severity: high
es-toolkit `compat` `template` compiles attacker-controlled options into executable source (three injection sites) - https://github.com/advisories/GHSA-mc5p-3gj7-h877
fix available via `npm audit fix`
node_modules/es-toolkit

fast-uri  3.0.0 - 3.1.8
Severity: moderate
fast-uri vulnerable to URI scheme spoofing via percent-encoded scheme decoding - https://github.com/advisories/GHSA-w74x-v6f9-j3xg
fast-uri vulnerable to improper path equivalence in relative reference normalization - https://github.com/advisories/GHSA-xhq7-xmqj-769h
fast-uri vulnerable to host confusion via unchecked WHATWG host canonicalization - https://github.com/advisories/GHSA-wjr9-j795-jxcr
fast-uri vulnerable to scheme injection via an unescaped first-segment colon in suffix references - https://github.com/advisories/GHSA-333x-w4r6-6crp
fix available via `npm audit fix`
node_modules/fast-uri

glob  9.0.0 - 13.0.7
Severity: moderate
Glob: AbortSignal cancellation bypass allows post-timeout filesystem traversal - https://github.com/advisories/GHSA-3g3m-2fjr-6pw4
Depends on vulnerable versions of minimatch
fix available via `npm audit fix --force`
Will install vite-plugin-pwa@1.1.0, which is a breaking change
node_modules/glob
  workbox-build  >=7.4.0
  Depends on vulnerable versions of glob
  node_modules/workbox-build
    vite-plugin-pwa  >=1.2.0
    Depends on vulnerable versions of workbox-build
    node_modules/vite-plugin-pwa

minimatch  7.0.0 - 11.0.7
Severity: moderate
minimatch has potential denial of service via globparts amplification - https://github.com/advisories/GHSA-g3hv-75wg-m249
minimatch: minimatch.escape() output matches more or less than the literal input - https://github.com/advisories/GHSA-c859-jr93-m5j4
fix available via `npm audit fix --force`
Will install vite-plugin-pwa@1.1.0, which is a breaking change
node_modules/minimatch

react-router  7.0.0 - 7.18.4
Severity: high
React Router: Unauthenticated denial of service via unbounded route-manifest path expansion during SSR document rendering - https://github.com/advisories/GHSA-2rq8-3rm6-2w8f
React Router: Prototype Pollution via Vendored turbo-stream Deserializer - https://github.com/advisories/GHSA-qhgm-jj2j-75wj
fix available via `npm audit fix`
node_modules/react-router
  react-router-dom  7.0.0-pre.0 - 7.18.4
  Depends on vulnerable versions of react-router
  node_modules/react-router-dom

semver  6.0.0 - 6.3.1
Severity: moderate
node-semver has Regular Expression Denial of Service (ReDoS) in range parsing - https://github.com/advisories/GHSA-rfgr-cjwv-66j6
fix available via `npm audit fix`
node_modules/semver

serialize-javascript  <7.1.3
Severity: high
Serialize JavaScript: Cross-site scripting (XSS) via unescaped </script at the end of a serialized function body - https://github.com/advisories/GHSA-m5mm-p8h7-m29v
fix available via `npm audit fix`
node_modules/serialize-javascript

terser  5.0.0 - 5.51.2
Severity: moderate
Terser: Input sourcemap sourcesContent leaks, revealing input source code - https://github.com/advisories/GHSA-6jpm-p5cq-9q44
fix available via `npm audit fix`
node_modules/terser

vite  8.3.0 - 8.3.6
Severity: critical
Vite: Network-exposed development server permits remote code execution - https://github.com/advisories/GHSA-p4f5-76q4-ffq7
fix available via `npm audit fix`
node_modules/vite

zod  <4.6.6
Severity: high
Zod can exhaust memory while validating oversized constrained collections - https://github.com/advisories/GHSA-mrhx-c7xc-m3w5
fix available via `npm audit fix --force`
Will install zod@4.6.7, which is a breaking change
node_modules/zod

14 vulnerabilities (1 low, 7 moderate, 4 high, 2 critical)

To address issues that do not require attention, run:
  npm audit fix

To address all issues (including breaking changes), run:
  npm audit fix --force
```

### Additional reproduction: `node --test tests/notifications.test.mjs`

```text
node:internal/modules/esm/resolve:272
    throw new ERR_MODULE_NOT_FOUND(
          ^

Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/home/runner/work/Expense_Tracker/Expense_Tracker/src/lib/notifications.ts' imported from /home/runner/work/Expense_Tracker/Expense_Tracker/tests/notifications.test.mjs
    at finalizeResolution (node:internal/modules/esm/resolve:272:11)
    at moduleResolve (node:internal/modules/esm/resolve:879:10)
    at defaultResolve (node:internal/modules/esm/resolve:1006:12)
    at #cachedDefaultResolve (node:internal/modules/esm/loader:705:20)
    at ModuleLoader.resolveSync (node:internal/modules/esm/loader:763:56)
    at ModuleLoader.getOrCreateModuleJob (node:internal/modules/esm/loader:687:36)
    at ModuleJob.syncLink (node:internal/modules/esm/module_job:276:33)
    at ModuleJob.link (node:internal/modules/esm/module_job:381:17) {
  code: 'ERR_MODULE_NOT_FOUND',
  url: 'file:///home/runner/work/Expense_Tracker/Expense_Tracker/src/lib/notifications.ts'
}

Node.js v24.22.1
✖ tests/notifications.test.mjs (41.317573ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 50.053288

✖ failing tests:

test at tests/notifications.test.mjs:1:1
✖ tests/notifications.test.mjs (41.317573ms)
  'test failed'
```

## NOT VERIFIED

- Knip exits 1 because of unused files/exports/dependencies as well as the stale notification import. Most findings are not yet confirmed as defects; unused exports may be public UI/library exports.
- Browser/offline/responsive/manual QA has not been run.
- Dependency remediation remains open.

## Initial verdict

**Not ready.** AUDIT-02 is High/Open and the Knip command exits 1.
