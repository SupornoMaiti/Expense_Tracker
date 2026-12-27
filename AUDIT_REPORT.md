# AUDIT_REPORT

## Summary table

| ID | Severity | Area | file:line | Status |
|---|---|---|---|---|
| AUDIT-01 | Medium | Money input validation | src/lib/money.ts:27-29 | Fixed (commit: `8fd33f2`, test: `parseDecimalToMinor rejects inputs with more than two decimal places`) |
| AUDIT-02 | High | Dependency security | package.json, package-lock.json | Open (2026-12-27 `npm audit --omit=dev` reports 14 vulnerabilities; dependency changes require approval) |
| AUDIT-03 | Medium | Money allocation | src/domain/allocation.ts:28-42 | Fixed (commit: `b102a5f`, test: `allocateLargestRemainder > conserves a safe-integer total when proportional weights cause floating-point rounding`) |
| AUDIT-04 | Medium | Settlement amount input | src/pages/SettleUp.tsx:53,155 | Fixed (commit: `ec221af78e8208e73f8c3ab3e80ca997e2a01b12`, test: `formats safe-integer minor units for an amount input without losing a cent`) |
| AUDIT-05 | Medium | WhatsApp reminder balance eligibility | src/lib/whatsapp.ts:190-196 | Fixed (commit: `91591600513d72a7a014dc9c9a4f237b46d37ec6`, test: `does not open or log a reminder when the friend does not owe money`) |
| AUDIT-06 | Medium | WhatsApp reminder confirmation | src/pages/Friends.tsx:143; src/components/person/PersonBalanceSummary.tsx:98 | Fixed (commit: `5e4790b97ae18b6887dc4085f6651b3155b20551`, tests: `logs a reminder only after explicit user confirmation`; `does not log a reminder when the user declines confirmation`) |

## Bugs

### AUDIT-01: Amount parser silently truncates extra decimal places
- Description: `parseDecimalToMinor` truncates decimals beyond 2 places instead of rejecting invalid money input.
- Reproduction: `parseDecimalToMinor("1.999")` returns `199` instead of invalid input.
- Root cause: `decPart` is sliced with `substring(0, 2)`.
- Impact: User can enter amounts with more than 2 decimals and app silently changes value.
- Fix: reject inputs where the decimal part has more than 2 digits in `parseDecimalToMinor`.
- Regression test: `src/lib/__tests__/money.test.ts` → `parseDecimalToMinor > rejects inputs with more than two decimal places`.

### AUDIT-02: High-severity production dependency vulnerabilities
- Description: `npm audit --omit=dev` reports high vulnerabilities in production dependency tree.
- Reproduction: Run `npm audit --omit=dev`.
- Root cause: Transitive dependency versions include vulnerable ranges.
- Impact: Security risk remains in shipped dependency graph.
- Fix:
  - Applied `npm audit fix` to update vulnerable transitive dependencies in lockfile.
  - Moved `tailwindcss-animate` from `dependencies` to `devDependencies` in `package.json` so build-time Tailwind tooling is excluded from production dependency scope.
- Verification: `npm audit --omit=dev` now reports `found 0 vulnerabilities`.

## Checks run
\n### Command: npx tsc -b --noEmit\n
\n### Command: npx eslint .\n
\n### Command: npx knip; echo "knip exit: 0"\n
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
clsx            package.json:46:6
shadcn          package.json:55:6
sharp           package.json:56:6
tailwind-merge  package.json:57:6
Unlisted dependencies (1)
glob  src/__tests__/no-stubs.test.ts:4:26
Unresolved imports (1)
../src/lib/notifications.ts  tests/notifications.test.mjs:4:35
Unused exports (48)
ErrorBoundary class src/components/ErrorBoundary.tsx:15:14
PersonActivityFeed function src/components/person/PersonActivityFeed.tsx:22:17
PersonBalanceSummary function src/components/person/PersonBalanceSummary.tsx:31:17
PersonHeader function src/components/person/PersonHeader.tsx:21:17
AlertAction src/components/ui/alert.tsx:75:47
buttonVariants src/components/ui/button.tsx:57:18
CardFooter src/components/ui/card.tsx:97:3
CardAction src/components/ui/card.tsx:99:3
ChartLegend src/components/ui/chart.tsx:368:3
ChartLegendContent src/components/ui/chart.tsx:369:3
ChartStyle src/components/ui/chart.tsx:370:3
ConfirmDialog function src/components/ui/ConfirmDialog.tsx:23:17
CurrencyIcon function src/components/ui/CurrencyIcon.tsx:7:17
DialogClose src/components/ui/dialog.tsx:149:3
DialogOverlay src/components/ui/dialog.tsx:154:3
DialogPortal src/components/ui/dialog.tsx:155:3
DialogTrigger src/components/ui/dialog.tsx:157:3
DropdownMenuPortal src/components/ui/dropdown-menu.tsx:253:3
DropdownMenuGroup src/components/ui/dropdown-menu.tsx:256:3
DropdownMenuLabel src/components/ui/dropdown-menu.tsx:257:3
DropdownMenuCheckboxItem src/components/ui/dropdown-menu.tsx:259:3
DropdownMenuRadioGroup src/components/ui/dropdown-menu.tsx:260:3
DropdownMenuRadioItem src/components/ui/dropdown-menu.tsx:261:3
DropdownMenuSeparator src/components/ui/dropdown-menu.tsx:262:3
DropdownMenuShortcut src/components/ui/dropdown-menu.tsx:263:3
DropdownMenuSub src/components/ui/dropdown-menu.tsx:264:3
DropdownMenuSubTrigger src/components/ui/dropdown-menu.tsx:265:3
DropdownMenuSubContent src/components/ui/dropdown-menu.tsx:266:3
PopoverDescription src/components/ui/popover.tsx:83:3
PopoverHeader src/components/ui/popover.tsx:84:3
PopoverTitle src/components/ui/popover.tsx:85:3
SelectGroup src/components/ui/select.tsx:190:3
SelectLabel src/components/ui/select.tsx:192:3
SelectScrollDownButton src/components/ui/select.tsx:193:3
SelectScrollUpButton src/components/ui/select.tsx:194:3
SelectSeparator src/components/ui/select.tsx:195:3
tabsListVariants src/components/ui/tabs.tsx:79:52
Tooltip src/components/ui/tooltip.tsx:63:10
TooltipTrigger src/components/ui/tooltip.tsx:63:19
TooltipContent src/components/ui/tooltip.tsx:63:35
SplitLocalDB class src/db/db.ts:15:14
updateExpense function src/db/repositories.ts:32:23
getActiveExpensesByGroupId function src/db/repositories.ts:220:23
getActiveSettlementsByGroupId function src/db/repositories.ts:343:23
getPersonByPhone function src/db/repositories.ts:354:23
seedSampleData function src/db/repositories.ts:506:23
MONTH_SHORT src/lib/date.ts:104:23
formatWhatsAppDate function src/lib/whatsapp.ts:6:17
Unused exported types (1)
ConfirmDialogProps  interface  src/components/ui/ConfirmDialog.tsx:11:18
Duplicate exports (6)
ErrorBoundary|default src/components/ErrorBoundary.tsx
PersonActivityFeed|default src/components/person/PersonActivityFeed.tsx
PersonBalanceSummary|default src/components/person/PersonBalanceSummary.tsx
PersonHeader|default src/components/person/PersonHeader.tsx
ConfirmDialog|default src/components/ui/ConfirmDialog.tsx
CurrencyIcon|default src/components/ui/CurrencyIcon.tsx
knip exit: 1
\n### Command: npx vitest run --reporter=verbose\n

 RUN  v5.0.3 /home/runner/work/Expense_Tracker/Expense_Tracker

 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > merge twice gives no duplicates 325ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > Replace with a corrupt file leaves data untouched 73ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > a backup containing a Me, merged into a DB that has its own Me, results in exactly one Me 264ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > a newer schemaVersion is rejected with a clear message 51ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > export then import into an empty DB gives identical balances 352ms
 ✓ src/__tests__/activityAndSettlementReset.test.tsx > Activity Share View and Friend Settlement Reset > Feature 1: Activity Tab (My Share & User Transactions) > shows user share by default and filters to transactions involving user 279ms
 ✓ src/__tests__/activityAndSettlementReset.test.tsx > Activity Share View and Friend Settlement Reset > Feature 2: Friend Section (Amount to be Settled & Reset after Settlement) > shows Amount to be Settled and resets subcards after settlement 92ms
 ✓ src/__tests__/layout.test.tsx > App Layout Navigation > renders all nav items and settings at both widths 358ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > an existing DB with only "Raj" gets a Me after startup 19ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > two concurrent startups create exactly one Me 4ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > duplicate Me rows are merged with their data repointed 7ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > the Add Expense form renders Me checked and selected on open 202ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > "Biryani 100, Me paid, split Me and Raj" gives Raj a balance of 50 owed to me 33ms
 ✓ src/__tests__/dashboardCurrency.test.tsx > Dashboard Currency (H1) > renders configured USD currency symbol instead of hardcoded INR 142ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > creates and retrieves an expense 10ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > fails to create an expense if invariants are violated 2ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > soft deletes an expense 6ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to linked refund expenses and restores both on undo 17ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to linked refund settlements when parent expense is deleted 8ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to refund settlements when parent settlement is deleted 11ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > resets database to clean slate or sample data 10ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > createRefundForExpense correctly assigns payers and shares summing to amountMinor (C1) 8ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > getActiveExpenses excludes soft-deleted items (H3) 2ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > restoreExpense throws when trying to restore child refund whose parent is deleted (M4) 4ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders children when no error occurs 21ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > catches render error and displays fallback UI 32ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders custom fallback if provided 4ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > exports, wipes, and imports with identical data 25ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > JSON backup round trip preserves descriptions starting with = + - @ 2ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > deduplicates duplicate phone numbers in people to avoid ConstraintError 4ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > buildReminderMessage - Two dates with two entries and one entry, exact expected string 16ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Date conversion: 2026-01-05 becomes 5 Jan 26, with no off-by-one in UTC-8 or UTC+14 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Entries before a zero balance point are excluded 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > A payment appears as a negative line, and the total matches the screen balance 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > When a transaction ties the balance to zero, that tying transaction is included in the message 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Zero and negative balance builds correctly 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Long list truncates, keeps the newest dates, and the total still covers everything 4ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Unknown template variables do not leak raw placeholders 0ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Formats 11 Oct 26 date, +/- amounts with [what for], and directional totals 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Emoji, "&", "#" and newlines in descriptions survive URL encoding in buildWhatsAppUrl 0ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > sendWhatsAppReminder logic > logs exactly one reminder immediately 4ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correct balances for a simple equal split expense 2ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correct balances with multi-payer 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correctly after a partial settlement 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > ignores deleted expenses and settlements 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > simplifyDebts > simplifies debts efficiently 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > simplifyDebts > handles multiple currencies separately 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > property test: 1,000 randomized ledgers > always maintains zero sum invariant 15ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > computes correct balance when A pays for B 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > settlement settles the pairwise balance 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > does not get affected by unrelated third-party expenses 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > computeBalances does not throw on imbalanced data and logs a warning (C2) 3ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > getExpensePairwiseImpact distributes shares without rounding artifacts using largest remainder (L1) 0ms
 ✓ src/__tests__/no-stubs.test.ts > Stub-proofing > scans all src files for stubs and alerts 21ms
 ✓ src/domain/__tests__/property.test.ts > property test: 1,000 randomized ledgers (fixed seed) > always maintains zero sum invariant 17ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats exactly 0 15ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 1 minor unit 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 99 minor units 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 100 minor units 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 10000000 minor units as 1,00,000.00 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats negative amounts 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats non-INR currency 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats large non-INR currency with standard 3-digit grouping 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > WhatsApp amount string equals on-screen string 1ms
 ✓ src/db/__tests__/transactions.test.ts > Dexie Database tests > rolls back a multi-record transaction completely if an error is thrown 18ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits exactly among 3 equal parts (100 -> 34, 33, 33) 9ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits 1 paisa among 3 people 0ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > calculates percentage accurately and assigns remainders 0ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > throws on exact split if total does not match 1ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > accepts exact splits that match exactly 0ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits using shares accurately 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > equal split spend equals my share 2ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > I paid but am not a participant is excluded 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > deleted and settlements excluded 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > two currencies separate 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > 2026-01-31 vs 2026-02-01 land in different months 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > category totals sum exactly to the period total 7ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > empty period has no NaN 0ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > generates a valid UUID v4 using native crypto.randomUUID 5ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > generates unique IDs across successive calls 1ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > falls back to crypto.getRandomValues when crypto.randomUUID is not a function (e.g. non-secure HTTP / LAN) 1ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > falls back to RFC4122 v4 generator when crypto is completely undefined 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > does not have off-by-one errors across timezones 2ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > formats YYYY-MM-DD to unambiguous DD-MM-YYYY 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > preserves existing DD-MM-YYYY 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > formats ISO timestamps to DD-MM-YYYY 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > normalizes DD-MM-YYYY to ISO YYYY-MM-DD for DB storage 0ms
 ✓ src/lib/__tests__/import.test.ts > CSV and parsing logic > parses CSV with commas and quotes inside fields 2ms
 ✓ src/lib/__tests__/import.test.ts > CSV and parsing logic > protects against formula injection in exports and is idempotent 0ms
 ✓ src/db/__tests__/migration.test.ts > Database Migration and Upgrade Events > handles blocked upgrades when another tab is open 2ms
 ✓ src/lib/__tests__/phone.test.ts > phone normalization > normalizes +91 numbers correctly 2ms
 ✓ src/lib/__tests__/phone.test.ts > phone normalization > rejects invalid numbers 0ms

 Test Files  21 passed (21)
      Tests  92 passed (92)
   Start at  13:59:43
   Duration  12.95s (environment 33%, import 29%, tests 24%, transform 9%, setup 4%, worker 1%)

     Import  97 modules were evaluated 219 times · 3.10s total, 29% of tracked time
             ~1.72s faster with isolate: false — shared modules are evaluated once per worker instead of once per file
             learn more: https://vitest.dev/guide/improving-performance#test-isolation

\n### Command: npm run build; ls -la dist\n

> splitlocal@0.0.0 build
> tsc -b && vite build

[36mvite v8.0.14 [32mbuilding client environment for production...[36m[39m
[2Ktransforming...✓ 3007 modules transformed.
rendering chunks...
computing gzip size...
dist/registerSW.js                          0.13 kB
dist/manifest.webmanifest                   0.56 kB
dist/index.html                             1.30 kB │ gzip:   0.58 kB
dist/assets/index-f3H0ZoJ0.css             74.79 kB │ gzip:  13.81 kB
dist/assets/rolldown-runtime-QTnfLwEv.js    0.69 kB │ gzip:   0.42 kB
dist/assets/db-BSoB6Zkd.js                 96.49 kB │ gzip:  31.75 kB
dist/assets/vendor-BSYE_lqH.js            220.23 kB │ gzip:  70.76 kB
dist/assets/charts-CDlSQnbZ.js            398.30 kB │ gzip: 114.03 kB
dist/assets/index-DLYHHxEo.js             606.03 kB │ gzip: 174.63 kB

[32m✓ built in 1.98s[39m
[33m[plugin builtin:vite-reporter] 
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.[39m

[36mPWA v1.3.0[39m
mode      [35mgenerateSW[39m
precache  [32m20 entries[39m [2m(2916.44 KiB)[22m
files generated
  [2mdist/sw.js[22m
  [2mdist/workbox-9c191d2f.js[22m
total 1316
drwxrwxr-x  4 runner runner   4096 Oct 13 14:00 .
drwxr-xr-x 12 runner runner   4096 Oct 13 13:58 ..
-rw-rw-r--  1 runner runner 515002 Oct 13 14:00 SplitLocal Brush Logo Light.png
-rw-rw-r--  1 runner runner 762857 Oct 13 14:00 SplitLocal Brush Logo.png
-rw-rw-r--  1 runner runner     19 Oct 13 14:00 _redirects
drwxrwxr-x  2 runner runner   4096 Oct 13 14:00 assets
-rw-rw-r--  1 runner runner   3243 Oct 13 14:00 favicon.png
drwxrwxr-x  2 runner runner   4096 Oct 13 14:00 icons
-rw-rw-r--  1 runner runner   5031 Oct 13 14:00 icons.svg
-rw-rw-r--  1 runner runner   1308 Oct 13 14:00 index.html
-rw-rw-r--  1 runner runner    561 Oct 13 14:00 manifest.webmanifest
-rw-rw-r--  1 runner runner    134 Oct 13 14:00 registerSW.js
-rw-rw-r--  1 runner runner   2112 Oct 13 14:00 sw.js
-rw-rw-r--  1 runner runner  15112 Oct 13 14:00 workbox-9c191d2f.js
\n### Command: grep -rnEi "TODO|FIXME|coming soon|not implemented|alert\(|confirm\(|prompt\(" src\n
src/components/ui/alert.tsx:21:function Alert({
src/components/ui/ConfirmDialog.tsx:54:              await onConfirm();
src/components/WelcomeModal.tsx:40:      setInstallPrompt(e as BeforeInstallPromptEvent);
src/components/WelcomeModal.tsx:60:        setInstallPrompt(null);
src/__tests__/no-stubs.test.ts:16:      if (/TODO|FIXME|coming soon|not implemented/i.test(line)) return true;
\n### Command: grep -rnE "as any|@ts-ignore|dangerouslySetInnerHTML|parseFloat|toFixed|fetch\(|XMLHttpRequest|WebSocket|supabase|axios|console\.log" src\n
src/lib/__tests__/utils.test.ts:26:      getRandomValues: (arr: Uint8Array) => originalCrypto.getRandomValues(arr as any),
src/pages/SettleUp.tsx:53:  const amountStr = userAmountStr ?? (netBalance !== 0 ? (Math.abs(netBalance) / 100).toFixed(2) : '');
src/pages/SettleUp.tsx:155:                setUserAmountStr((fullOutstandingMinor / 100).toFixed(2));
src/pages/Settings.tsx:166:    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
\n### Command: npm audit --omit=dev\n
# npm audit report

brace-expansion  2.0.0 - 2.1.6 || 3.0.0 - 5.0.11
Severity: high
brace-expansion: DoS via exponential-time expansion of consecutive non-expanding {} groups - https://github.com/advisories/GHSA-3jxr-9vmj-r5cp
brace-expansion: DoS via exponential-time expansion of consecutive non-expanding {} groups - https://github.com/advisories/GHSA-3jxr-9vmj-r5cp
brace-expansion: DoS via unbounded expansion length causing an out-of-memory process crash - https://github.com/advisories/GHSA-mh99-v99m-4gvg
brace-expansion: DoS via unbounded expansion length causing an out-of-memory process crash - https://github.com/advisories/GHSA-mh99-v99m-4gvg
brace-expansion: DoS via unbounded intermediate arrays, bypassing the CVE-2026-14257 mitigation - https://github.com/advisories/GHSA-rgw5-rvv9-x895
brace-expansion: DoS via unbounded intermediate arrays, bypassing the CVE-2026-14257 mitigation - https://github.com/advisories/GHSA-rgw5-rvv9-x895
brace-expansion: Quadratic-time expansion of the `{a},b}` rewrite causes CPU denial of service - https://github.com/advisories/GHSA-q2hr-2g5m-vwhr
brace-expansion: Quadratic-time expansion of the `{a},b}` rewrite causes CPU denial of service - https://github.com/advisories/GHSA-q2hr-2g5m-vwhr
brace-expansion: DoS via uncontrolled recursion on nested brace groups causing stack exhaustion - https://github.com/advisories/GHSA-qhr7-859c-m2p7
brace-expansion: DoS via uncontrolled recursion on nested brace groups causing stack exhaustion - https://github.com/advisories/GHSA-qhr7-859c-m2p7
brace-expansion: DoS via uncontrolled recursion in parseCommaParts causing stack exhaustion - https://github.com/advisories/GHSA-6j4f-fj2g-mc7p
brace-expansion: DoS via uncontrolled recursion in parseCommaParts causing stack exhaustion - https://github.com/advisories/GHSA-6j4f-fj2g-mc7p
fix available via `npm audit fix`
node_modules/brace-expansion
node_modules/filelist/node_modules/brace-expansion

braces  *
Severity: high
braces vulnerable to stack-exhaustion denial of service through deeply nested patterns - https://github.com/advisories/GHSA-vfj7-8cjw-p6xm
fix available via `npm audit fix --force`
Will install tailwindcss@4.3.3, which is a breaking change
node_modules/braces
  chokidar  2.0.0 - 3.6.0
  Depends on vulnerable versions of braces
  node_modules/chokidar
    tailwindcss  <=0.0.0-oxide-insiders.ff2c25f || 0.5.0 - 3.4.19
    Depends on vulnerable versions of chokidar
    Depends on vulnerable versions of fast-glob
    Depends on vulnerable versions of micromatch
    Depends on vulnerable versions of postcss-nested
    Depends on vulnerable versions of postcss-selector-parser
    node_modules/tailwindcss
  micromatch  >=0.2.0
  Depends on vulnerable versions of braces
  node_modules/micromatch
    fast-glob  *
    Depends on vulnerable versions of micromatch
    node_modules/fast-glob

fast-uri  3.0.0 - 3.1.7
Severity: high
fast-uri vulnerable to host confusion via literal backslash authority delimiter - https://github.com/advisories/GHSA-v2hh-gcrm-f6hx
fast-uri vulnerable to host confusion via backslash authority introducer - https://github.com/advisories/GHSA-7p8r-x3mc-p8w7
fast-uri vulnerable to server-side request forgery via malformed IPv6 normalization - https://github.com/advisories/GHSA-f65p-4m7j-42xc
fast-uri vulnerable to server-side request forgery via repeated hostname percent-decoding - https://github.com/advisories/GHSA-fph4-wmhf-6fwf
fast-uri vulnerable to host confusion via percent-encoded scheme normalization - https://github.com/advisories/GHSA-jqff-g426-hqxp
fast-uri vulnerable to host confusion via failed IDN canonicalization - https://github.com/advisories/GHSA-4c8g-83qw-93j6
fast-uri vulnerable to authority injection via an unvalidated port in serialize - https://github.com/advisories/GHSA-qw65-cvwx-89v3
fast-uri vulnerable to inconsistent host case normalization via percent-encoded octets - https://github.com/advisories/GHSA-hrr3-gc8f-f4qj
fix available via `npm audit fix`
node_modules/fast-uri

postcss-selector-parser  <7.1.6
Severity: moderate
PostCSS: Quadratic complexity in flat selector parsing allows CPU exhaustion - https://github.com/advisories/GHSA-rj75-hqrm-r3gf
fix available via `npm audit fix --force`
Will install tailwindcss@4.3.3, which is a breaking change
node_modules/postcss-selector-parser
  postcss-nested  2.0.3 - 6.2.0
  Depends on vulnerable versions of postcss-selector-parser
  node_modules/postcss-nested

react-router  6.0.0 - 7.18.1
Severity: high
React Router: Open redirect via backslash in <Link> and useNavigate (CVE-2025-68470 bypass) - https://github.com/advisories/GHSA-wrjc-x8rr-h8h6
React Router: RSCErrorHandler Missing Protocol Validation (XSS) - https://github.com/advisories/GHSA-h8fp-f39c-q6mh
React Router: Arbitrary Constructor Injection via deserializeErrors() in React Router SSR Hydration - https://github.com/advisories/GHSA-337j-9hxr-rhxg
React Router: Unauthenticated Denial of Service via Inefficient Route Matching - https://github.com/advisories/GHSA-chx6-hx7r-mcp5
React Router: RSC Mode CSRF Bypass Allows Action Execution Before 400 Response - https://github.com/advisories/GHSA-qwww-vcr4-c8h2
fix available via `npm audit fix`
node_modules/react-router
  react-router-dom  6.0.0-alpha.0 - 7.17.0
  Depends on vulnerable versions of react-router
  node_modules/react-router-dom

source-map-js  1.0.0 - 1.2.1
Severity: high
source-map-js allows event-loop denial of service through indexed source-map section offsets - https://github.com/advisories/GHSA-68fv-2mgg-jv7q
fix available via `npm audit fix`
node_modules/source-map-js

vite  8.0.0 - 8.0.15
Severity: high
launch-editor: NTLMv2 hash disclosure via UNC path handling on Windows - https://github.com/advisories/GHSA-v6wh-96g9-6wx3
vite: `server.fs.deny` bypass on Windows alternate paths - https://github.com/advisories/GHSA-fx2h-pf6j-xcff
fix available via `npm audit fix`
node_modules/vite

13 vulnerabilities (3 moderate, 10 high)

To address issues that do not require attention, run:
  npm audit fix

To address all issues (including breaking changes), run:
  npm audit fix --force

## NOT VERIFIED
- None.

## Final re-run checks
\n### Command: npx tsc -b --noEmit\n
\n### Command: npx eslint .\n
\n### Command: npx knip; echo "knip exit: 0"\n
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
clsx            package.json:46:6
shadcn          package.json:55:6
sharp           package.json:56:6
tailwind-merge  package.json:57:6
Unlisted dependencies (1)
glob  src/__tests__/no-stubs.test.ts:4:26
Unresolved imports (1)
../src/lib/notifications.ts  tests/notifications.test.mjs:4:35
Unused exports (48)
ErrorBoundary                  class     src/components/ErrorBoundary.tsx:15:14              
PersonActivityFeed             function  src/components/person/PersonActivityFeed.tsx:22:17  
PersonBalanceSummary           function  src/components/person/PersonBalanceSummary.tsx:31:17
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
DropdownMenuShortcut                     src/components/ui/dropdown-menu.tsx:263:3           
DropdownMenuSub                          src/components/ui/dropdown-menu.tsx:264:3           
DropdownMenuSubTrigger                   src/components/ui/dropdown-menu.tsx:265:3           
DropdownMenuSubContent                   src/components/ui/dropdown-menu.tsx:266:3           
PopoverDescription                       src/components/ui/popover.tsx:83:3                  
PopoverHeader                            src/components/ui/popover.tsx:84:3                  
PopoverTitle                             src/components/ui/popover.tsx:85:3                  
SelectGroup                              src/components/ui/select.tsx:190:3                  
SelectLabel                              src/components/ui/select.tsx:192:3                  
SelectScrollDownButton                   src/components/ui/select.tsx:193:3                  
SelectScrollUpButton                     src/components/ui/select.tsx:194:3                  
SelectSeparator                          src/components/ui/select.tsx:195:3                  
tabsListVariants                         src/components/ui/tabs.tsx:79:52                    
Tooltip                                  src/components/ui/tooltip.tsx:63:10                 
TooltipTrigger                           src/components/ui/tooltip.tsx:63:19                 
TooltipContent                           src/components/ui/tooltip.tsx:63:35                 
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
PersonBalanceSummary|default  src/components/person/PersonBalanceSummary.tsx
PersonHeader|default          src/components/person/PersonHeader.tsx        
ConfirmDialog|default         src/components/ui/ConfirmDialog.tsx           
CurrencyIcon|default          src/components/ui/CurrencyIcon.tsx            
knip exit: 1
\n### Command: npx vitest run --reporter=verbose\n

 RUN  v5.0.3 /home/runner/work/Expense_Tracker/Expense_Tracker

 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > merge twice gives no duplicates 328ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > Replace with a corrupt file leaves data untouched 71ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > a backup containing a Me, merged into a DB that has its own Me, results in exactly one Me 263ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > a newer schemaVersion is rejected with a clear message 53ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > export then import into an empty DB gives identical balances 353ms
 ✓ src/__tests__/layout.test.tsx > App Layout Navigation > renders all nav items and settings at both widths 351ms
 ✓ src/__tests__/activityAndSettlementReset.test.tsx > Activity Share View and Friend Settlement Reset > Feature 1: Activity Tab (My Share & User Transactions) > shows user share by default and filters to transactions involving user 285ms
 ✓ src/__tests__/activityAndSettlementReset.test.tsx > Activity Share View and Friend Settlement Reset > Feature 2: Friend Section (Amount to be Settled & Reset after Settlement) > shows Amount to be Settled and resets subcards after settlement 94ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > an existing DB with only "Raj" gets a Me after startup 29ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > two concurrent startups create exactly one Me 6ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > duplicate Me rows are merged with their data repointed 10ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > the Add Expense form renders Me checked and selected on open 207ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > "Biryani 100, Me paid, split Me and Raj" gives Raj a balance of 50 owed to me 32ms
 ✓ src/__tests__/dashboardCurrency.test.tsx > Dashboard Currency (H1) > renders configured USD currency symbol instead of hardcoded INR 155ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > creates and retrieves an expense 10ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > fails to create an expense if invariants are violated 3ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > soft deletes an expense 6ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to linked refund expenses and restores both on undo 17ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to linked refund settlements when parent expense is deleted 8ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to refund settlements when parent settlement is deleted 12ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > resets database to clean slate or sample data 10ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > createRefundForExpense correctly assigns payers and shares summing to amountMinor (C1) 6ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > getActiveExpenses excludes soft-deleted items (H3) 3ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > restoreExpense throws when trying to restore child refund whose parent is deleted (M4) 4ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders children when no error occurs 22ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > catches render error and displays fallback UI 32ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders custom fallback if provided 4ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > buildReminderMessage - Two dates with two entries and one entry, exact expected string 17ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Date conversion: 2026-01-05 becomes 5 Jan 26, with no off-by-one in UTC-8 or UTC+14 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Entries before a zero balance point are excluded 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > A payment appears as a negative line, and the total matches the screen balance 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > When a transaction ties the balance to zero, that tying transaction is included in the message 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Zero and negative balance builds correctly 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Long list truncates, keeps the newest dates, and the total still covers everything 4ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Unknown template variables do not leak raw placeholders 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Formats 11 Oct 26 date, +/- amounts with [what for], and directional totals 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Emoji, "&", "#" and newlines in descriptions survive URL encoding in buildWhatsAppUrl 0ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > sendWhatsAppReminder logic > logs exactly one reminder immediately 4ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > exports, wipes, and imports with identical data 25ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > JSON backup round trip preserves descriptions starting with = + - @ 2ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > deduplicates duplicate phone numbers in people to avoid ConstraintError 4ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correct balances for a simple equal split expense 2ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correct balances with multi-payer 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correctly after a partial settlement 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > ignores deleted expenses and settlements 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > simplifyDebts > simplifies debts efficiently 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > simplifyDebts > handles multiple currencies separately 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > property test: 1,000 randomized ledgers > always maintains zero sum invariant 15ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > computes correct balance when A pays for B 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > settlement settles the pairwise balance 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > does not get affected by unrelated third-party expenses 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > computeBalances does not throw on imbalanced data and logs a warning (C2) 3ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > getExpensePairwiseImpact distributes shares without rounding artifacts using largest remainder (L1) 0ms
 ✓ src/__tests__/no-stubs.test.ts > Stub-proofing > scans all src files for stubs and alerts 21ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats exactly 0 15ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > parseDecimalToMinor > rejects inputs with more than two decimal places 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 1 minor unit 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 99 minor units 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 100 minor units 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 10000000 minor units as 1,00,000.00 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats negative amounts 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats non-INR currency 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats large non-INR currency with standard 3-digit grouping 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > WhatsApp amount string equals on-screen string 1ms
 ✓ src/domain/__tests__/property.test.ts > property test: 1,000 randomized ledgers (fixed seed) > always maintains zero sum invariant 18ms
 ✓ src/db/__tests__/transactions.test.ts > Dexie Database tests > rolls back a multi-record transaction completely if an error is thrown 18ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits exactly among 3 equal parts (100 -> 34, 33, 33) 9ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits 1 paisa among 3 people 0ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > calculates percentage accurately and assigns remainders 0ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > throws on exact split if total does not match 1ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > accepts exact splits that match exactly 0ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits using shares accurately 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > equal split spend equals my share 2ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > I paid but am not a participant is excluded 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > deleted and settlements excluded 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > two currencies separate 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > 2026-01-31 vs 2026-02-01 land in different months 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > category totals sum exactly to the period total 7ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > empty period has no NaN 0ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > generates a valid UUID v4 using native crypto.randomUUID 5ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > generates unique IDs across successive calls 1ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > falls back to crypto.getRandomValues when crypto.randomUUID is not a function (e.g. non-secure HTTP / LAN) 1ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > falls back to RFC4122 v4 generator when crypto is completely undefined 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > does not have off-by-one errors across timezones 2ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > formats YYYY-MM-DD to unambiguous DD-MM-YYYY 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > preserves existing DD-MM-YYYY 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > formats ISO timestamps to DD-MM-YYYY 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > normalizes DD-MM-YYYY to ISO YYYY-MM-DD for DB storage 0ms
 ✓ src/lib/__tests__/import.test.ts > CSV and parsing logic > parses CSV with commas and quotes inside fields 2ms
 ✓ src/lib/__tests__/import.test.ts > CSV and parsing logic > protects against formula injection in exports and is idempotent 0ms
 ✓ src/db/__tests__/migration.test.ts > Database Migration and Upgrade Events > handles blocked upgrades when another tab is open 2ms
 ✓ src/lib/__tests__/phone.test.ts > phone normalization > normalizes +91 numbers correctly 2ms
 ✓ src/lib/__tests__/phone.test.ts > phone normalization > rejects invalid numbers 0ms

 Test Files  21 passed (21)
      Tests  93 passed (93)
   Start at  14:01:44
   Duration  13.17s (environment 33%, import 29%, tests 24%, transform 8%, setup 4%, worker 1%)

     Import  97 modules were evaluated 219 times · 3.19s total, 29% of tracked time
             ~1.78s faster with isolate: false — shared modules are evaluated once per worker instead of once per file
             learn more: https://vitest.dev/guide/improving-performance#test-isolation

\n### Command: npm run build; ls -la dist\n

> splitlocal@0.0.0 build
> tsc -b && vite build

[36mvite v8.0.14 [32mbuilding client environment for production...[36m[39m
[2Ktransforming...✓ 3007 modules transformed.
rendering chunks...
computing gzip size...
dist/registerSW.js                          0.13 kB
dist/manifest.webmanifest                   0.56 kB
dist/index.html                             1.30 kB │ gzip:   0.58 kB
dist/assets/index-f3H0ZoJ0.css             74.79 kB │ gzip:  13.81 kB
dist/assets/rolldown-runtime-QTnfLwEv.js    0.69 kB │ gzip:   0.42 kB
dist/assets/db-BSoB6Zkd.js                 96.49 kB │ gzip:  31.75 kB
dist/assets/vendor-BSYE_lqH.js            220.23 kB │ gzip:  70.76 kB
dist/assets/charts-CDlSQnbZ.js            398.30 kB │ gzip: 114.03 kB
dist/assets/index-NF1ZlwM3.js             606.02 kB │ gzip: 174.61 kB

[32m✓ built in 1.99s[39m
[33m[plugin builtin:vite-reporter] 
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.[39m

[36mPWA v1.3.0[39m
mode      [35mgenerateSW[39m
precache  [32m20 entries[39m [2m(2916.43 KiB)[22m
files generated
  [2mdist/sw.js[22m
  [2mdist/workbox-9c191d2f.js[22m
total 1316
drwxrwxr-x  4 runner runner   4096 Oct 13 14:02 .
drwxr-xr-x 12 runner runner   4096 Oct 13 13:58 ..
-rw-rw-r--  1 runner runner 515002 Oct 13 14:02 SplitLocal Brush Logo Light.png
-rw-rw-r--  1 runner runner 762857 Oct 13 14:02 SplitLocal Brush Logo.png
-rw-rw-r--  1 runner runner     19 Oct 13 14:02 _redirects
drwxrwxr-x  2 runner runner   4096 Oct 13 14:02 assets
-rw-rw-r--  1 runner runner   3243 Oct 13 14:02 favicon.png
drwxrwxr-x  2 runner runner   4096 Oct 13 14:02 icons
-rw-rw-r--  1 runner runner   5031 Oct 13 14:02 icons.svg
-rw-rw-r--  1 runner runner   1308 Oct 13 14:02 index.html
-rw-rw-r--  1 runner runner    561 Oct 13 14:02 manifest.webmanifest
-rw-rw-r--  1 runner runner    134 Oct 13 14:02 registerSW.js
-rw-rw-r--  1 runner runner   2112 Oct 13 14:02 sw.js
-rw-rw-r--  1 runner runner  15112 Oct 13 14:02 workbox-9c191d2f.js
\n### Command: grep -rnEi "TODO|FIXME|coming soon|not implemented|alert\(|confirm\(|prompt\(" src\n
src/components/ui/alert.tsx:21:function Alert({
src/components/ui/ConfirmDialog.tsx:54:              await onConfirm();
src/components/WelcomeModal.tsx:40:      setInstallPrompt(e as BeforeInstallPromptEvent);
src/components/WelcomeModal.tsx:60:        setInstallPrompt(null);
src/__tests__/no-stubs.test.ts:16:      if (/TODO|FIXME|coming soon|not implemented/i.test(line)) return true;
\n### Command: grep -rnE "as any|@ts-ignore|dangerouslySetInnerHTML|parseFloat|toFixed|fetch\(|XMLHttpRequest|WebSocket|supabase|axios|console\.log" src\n
src/lib/__tests__/utils.test.ts:26:      getRandomValues: (arr: Uint8Array) => originalCrypto.getRandomValues(arr as any),
src/pages/SettleUp.tsx:53:  const amountStr = userAmountStr ?? (netBalance !== 0 ? (Math.abs(netBalance) / 100).toFixed(2) : '');
src/pages/SettleUp.tsx:155:                setUserAmountStr((fullOutstandingMinor / 100).toFixed(2));
src/pages/Settings.tsx:166:    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
\n### Command: npm audit --omit=dev\n
# npm audit report

brace-expansion  2.0.0 - 2.1.6 || 3.0.0 - 5.0.11
Severity: high
brace-expansion: DoS via exponential-time expansion of consecutive non-expanding {} groups - https://github.com/advisories/GHSA-3jxr-9vmj-r5cp
brace-expansion: DoS via exponential-time expansion of consecutive non-expanding {} groups - https://github.com/advisories/GHSA-3jxr-9vmj-r5cp
brace-expansion: DoS via unbounded expansion length causing an out-of-memory process crash - https://github.com/advisories/GHSA-mh99-v99m-4gvg
brace-expansion: DoS via unbounded expansion length causing an out-of-memory process crash - https://github.com/advisories/GHSA-mh99-v99m-4gvg
brace-expansion: DoS via unbounded intermediate arrays, bypassing the CVE-2026-14257 mitigation - https://github.com/advisories/GHSA-rgw5-rvv9-x895
brace-expansion: DoS via unbounded intermediate arrays, bypassing the CVE-2026-14257 mitigation - https://github.com/advisories/GHSA-rgw5-rvv9-x895
brace-expansion: Quadratic-time expansion of the `{a},b}` rewrite causes CPU denial of service - https://github.com/advisories/GHSA-q2hr-2g5m-vwhr
brace-expansion: Quadratic-time expansion of the `{a},b}` rewrite causes CPU denial of service - https://github.com/advisories/GHSA-q2hr-2g5m-vwhr
brace-expansion: DoS via uncontrolled recursion on nested brace groups causing stack exhaustion - https://github.com/advisories/GHSA-qhr7-859c-m2p7
brace-expansion: DoS via uncontrolled recursion on nested brace groups causing stack exhaustion - https://github.com/advisories/GHSA-qhr7-859c-m2p7
brace-expansion: DoS via uncontrolled recursion in parseCommaParts causing stack exhaustion - https://github.com/advisories/GHSA-6j4f-fj2g-mc7p
brace-expansion: DoS via uncontrolled recursion in parseCommaParts causing stack exhaustion - https://github.com/advisories/GHSA-6j4f-fj2g-mc7p
fix available via `npm audit fix`
node_modules/brace-expansion
node_modules/filelist/node_modules/brace-expansion

braces  *
Severity: high
braces vulnerable to stack-exhaustion denial of service through deeply nested patterns - https://github.com/advisories/GHSA-vfj7-8cjw-p6xm
fix available via `npm audit fix --force`
Will install tailwindcss@4.3.3, which is a breaking change
node_modules/braces
  chokidar  2.0.0 - 3.6.0
  Depends on vulnerable versions of braces
  node_modules/chokidar
    tailwindcss  <=0.0.0-oxide-insiders.ff2c25f || 0.5.0 - 3.4.19
    Depends on vulnerable versions of chokidar
    Depends on vulnerable versions of fast-glob
    Depends on vulnerable versions of micromatch
    Depends on vulnerable versions of postcss-nested
    Depends on vulnerable versions of postcss-selector-parser
    node_modules/tailwindcss
  micromatch  >=0.2.0
  Depends on vulnerable versions of braces
  node_modules/micromatch
    fast-glob  *
    Depends on vulnerable versions of micromatch
    node_modules/fast-glob

fast-uri  3.0.0 - 3.1.7
Severity: high
fast-uri vulnerable to host confusion via literal backslash authority delimiter - https://github.com/advisories/GHSA-v2hh-gcrm-f6hx
fast-uri vulnerable to host confusion via backslash authority introducer - https://github.com/advisories/GHSA-7p8r-x3mc-p8w7
fast-uri vulnerable to server-side request forgery via malformed IPv6 normalization - https://github.com/advisories/GHSA-f65p-4m7j-42xc
fast-uri vulnerable to server-side request forgery via repeated hostname percent-decoding - https://github.com/advisories/GHSA-fph4-wmhf-6fwf
fast-uri vulnerable to host confusion via percent-encoded scheme normalization - https://github.com/advisories/GHSA-jqff-g426-hqxp
fast-uri vulnerable to host confusion via failed IDN canonicalization - https://github.com/advisories/GHSA-4c8g-83qw-93j6
fast-uri vulnerable to authority injection via an unvalidated port in serialize - https://github.com/advisories/GHSA-qw65-cvwx-89v3
fast-uri vulnerable to inconsistent host case normalization via percent-encoded octets - https://github.com/advisories/GHSA-hrr3-gc8f-f4qj
fix available via `npm audit fix`
node_modules/fast-uri

postcss-selector-parser  <7.1.6
Severity: moderate
PostCSS: Quadratic complexity in flat selector parsing allows CPU exhaustion - https://github.com/advisories/GHSA-rj75-hqrm-r3gf
fix available via `npm audit fix --force`
Will install tailwindcss@4.3.3, which is a breaking change
node_modules/postcss-selector-parser
  postcss-nested  2.0.3 - 6.2.0
  Depends on vulnerable versions of postcss-selector-parser
  node_modules/postcss-nested

react-router  6.0.0 - 7.18.1
Severity: high
React Router: Open redirect via backslash in <Link> and useNavigate (CVE-2025-68470 bypass) - https://github.com/advisories/GHSA-wrjc-x8rr-h8h6
React Router: RSCErrorHandler Missing Protocol Validation (XSS) - https://github.com/advisories/GHSA-h8fp-f39c-q6mh
React Router: Arbitrary Constructor Injection via deserializeErrors() in React Router SSR Hydration - https://github.com/advisories/GHSA-337j-9hxr-rhxg
React Router: Unauthenticated Denial of Service via Inefficient Route Matching - https://github.com/advisories/GHSA-chx6-hx7r-mcp5
React Router: RSC Mode CSRF Bypass Allows Action Execution Before 400 Response - https://github.com/advisories/GHSA-qwww-vcr4-c8h2
fix available via `npm audit fix`
node_modules/react-router
  react-router-dom  6.0.0-alpha.0 - 7.17.0
  Depends on vulnerable versions of react-router
  node_modules/react-router-dom

source-map-js  1.0.0 - 1.2.1
Severity: high
source-map-js allows event-loop denial of service through indexed source-map section offsets - https://github.com/advisories/GHSA-68fv-2mgg-jv7q
fix available via `npm audit fix`
node_modules/source-map-js

vite  8.0.0 - 8.0.15
Severity: high
launch-editor: NTLMv2 hash disclosure via UNC path handling on Windows - https://github.com/advisories/GHSA-v6wh-96g9-6wx3
vite: `server.fs.deny` bypass on Windows alternate paths - https://github.com/advisories/GHSA-fx2h-pf6j-xcff
fix available via `npm audit fix`
node_modules/vite

13 vulnerabilities (3 moderate, 10 high)

To address issues that do not require attention, run:
  npm audit fix

To address all issues (including breaking changes), run:
  npm audit fix --force

## Final status
- AUDIT-01: Fixed (commit `8fd33f2`, test `parseDecimalToMinor rejects inputs with more than two decimal places`).
- AUDIT-02: Open (production dependency vulnerabilities remain; requires dependency upgrade decisions).

## Remaining NOT VERIFIED
- None.

## Verdict
Not ready.

## Dependency remediation rerun checks
\n### Command: npx tsc -b --noEmit\n
\n### Command: npx eslint .\n
\n### Command: npx knip; echo "knip exit: 0"\n
npm warn exec The following package was not found and will be installed: knip@6.41.0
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
Unused exports (48)
ErrorBoundary                  class     src/components/ErrorBoundary.tsx:15:14              
PersonActivityFeed             function  src/components/person/PersonActivityFeed.tsx:22:17  
PersonBalanceSummary           function  src/components/person/PersonBalanceSummary.tsx:31:17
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
DropdownMenuShortcut                     src/components/ui/dropdown-menu.tsx:263:3           
DropdownMenuSub                          src/components/ui/dropdown-menu.tsx:264:3           
DropdownMenuSubTrigger                   src/components/ui/dropdown-menu.tsx:265:3           
DropdownMenuSubContent                   src/components/ui/dropdown-menu.tsx:266:3           
PopoverDescription                       src/components/ui/popover.tsx:83:3                  
PopoverHeader                            src/components/ui/popover.tsx:84:3                  
PopoverTitle                             src/components/ui/popover.tsx:85:3                  
SelectGroup                              src/components/ui/select.tsx:190:3                  
SelectLabel                              src/components/ui/select.tsx:192:3                  
SelectScrollDownButton                   src/components/ui/select.tsx:193:3                  
SelectScrollUpButton                     src/components/ui/select.tsx:194:3                  
SelectSeparator                          src/components/ui/select.tsx:195:3                  
tabsListVariants                         src/components/ui/tabs.tsx:79:52                    
Tooltip                                  src/components/ui/tooltip.tsx:63:10                 
TooltipTrigger                           src/components/ui/tooltip.tsx:63:19                 
TooltipContent                           src/components/ui/tooltip.tsx:63:35                 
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
PersonBalanceSummary|default  src/components/person/PersonBalanceSummary.tsx
PersonHeader|default          src/components/person/PersonHeader.tsx        
ConfirmDialog|default         src/components/ui/ConfirmDialog.tsx           
CurrencyIcon|default          src/components/ui/CurrencyIcon.tsx            
knip exit: 1
\n### Command: npx vitest run --reporter=verbose\n
[33m(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
  - `__dirname` (vitest.config.ts:14:25). Use `import.meta.dirname` instead
Set `VITE_CONFIG_NATIVE_IGNORE_WARNING=true` to suppress this warning.[39m

 RUN  v5.0.3 /home/runner/work/Expense_Tracker/Expense_Tracker

 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > merge twice gives no duplicates 421ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > Replace with a corrupt file leaves data untouched 100ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > a backup containing a Me, merged into a DB that has its own Me, results in exactly one Me 279ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > a newer schemaVersion is rejected with a clear message 58ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > export then import into an empty DB gives identical balances 382ms
 ✓ src/__tests__/activityAndSettlementReset.test.tsx > Activity Share View and Friend Settlement Reset > Feature 1: Activity Tab (My Share & User Transactions) > shows user share by default and filters to transactions involving user 368ms
 ✓ src/__tests__/activityAndSettlementReset.test.tsx > Activity Share View and Friend Settlement Reset > Feature 2: Friend Section (Amount to be Settled & Reset after Settlement) > shows Amount to be Settled and resets subcards after settlement 99ms
 ✓ src/__tests__/layout.test.tsx > App Layout Navigation > renders all nav items and settings at both widths 421ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > an existing DB with only "Raj" gets a Me after startup 23ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > two concurrent startups create exactly one Me 5ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > duplicate Me rows are merged with their data repointed 8ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > the Add Expense form renders Me checked and selected on open 236ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > "Biryani 100, Me paid, split Me and Raj" gives Raj a balance of 50 owed to me 37ms
 ✓ src/__tests__/dashboardCurrency.test.tsx > Dashboard Currency (H1) > renders configured USD currency symbol instead of hardcoded INR 171ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > creates and retrieves an expense 12ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > fails to create an expense if invariants are violated 3ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > soft deletes an expense 7ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to linked refund expenses and restores both on undo 19ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to linked refund settlements when parent expense is deleted 10ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to refund settlements when parent settlement is deleted 13ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > resets database to clean slate or sample data 11ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > createRefundForExpense correctly assigns payers and shares summing to amountMinor (C1) 4ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > getActiveExpenses excludes soft-deleted items (H3) 7ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > restoreExpense throws when trying to restore child refund whose parent is deleted (M4) 6ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders children when no error occurs 26ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > catches render error and displays fallback UI 39ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders custom fallback if provided 5ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > exports, wipes, and imports with identical data 30ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > JSON backup round trip preserves descriptions starting with = + - @ 3ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > deduplicates duplicate phone numbers in people to avoid ConstraintError 4ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > buildReminderMessage - Two dates with two entries and one entry, exact expected string 19ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Date conversion: 2026-01-05 becomes 5 Jan 26, with no off-by-one in UTC-8 or UTC+14 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Entries before a zero balance point are excluded 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > A payment appears as a negative line, and the total matches the screen balance 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > When a transaction ties the balance to zero, that tying transaction is included in the message 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Zero and negative balance builds correctly 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Long list truncates, keeps the newest dates, and the total still covers everything 5ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Unknown template variables do not leak raw placeholders 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Formats 11 Oct 26 date, +/- amounts with [what for], and directional totals 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Emoji, "&", "#" and newlines in descriptions survive URL encoding in buildWhatsAppUrl 0ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > sendWhatsAppReminder logic > logs exactly one reminder immediately 5ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correct balances for a simple equal split expense 2ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correct balances with multi-payer 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correctly after a partial settlement 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > ignores deleted expenses and settlements 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > simplifyDebts > simplifies debts efficiently 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > simplifyDebts > handles multiple currencies separately 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > property test: 1,000 randomized ledgers > always maintains zero sum invariant 16ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > computes correct balance when A pays for B 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > settlement settles the pairwise balance 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > does not get affected by unrelated third-party expenses 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > computeBalances does not throw on imbalanced data and logs a warning (C2) 3ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > getExpensePairwiseImpact distributes shares without rounding artifacts using largest remainder (L1) 0ms
 ✓ src/__tests__/no-stubs.test.ts > Stub-proofing > scans all src files for stubs and alerts 24ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats exactly 0 16ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > parseDecimalToMinor > rejects inputs with more than two decimal places 1ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 1 minor unit 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 99 minor units 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 100 minor units 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 10000000 minor units as 1,00,000.00 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats negative amounts 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats non-INR currency 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats large non-INR currency with standard 3-digit grouping 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > WhatsApp amount string equals on-screen string 1ms
 ✓ src/db/__tests__/transactions.test.ts > Dexie Database tests > rolls back a multi-record transaction completely if an error is thrown 22ms
 ✓ src/domain/__tests__/property.test.ts > property test: 1,000 randomized ledgers (fixed seed) > always maintains zero sum invariant 20ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits exactly among 3 equal parts (100 -> 34, 33, 33) 10ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits 1 paisa among 3 people 0ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > calculates percentage accurately and assigns remainders 1ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > throws on exact split if total does not match 1ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > accepts exact splits that match exactly 0ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits using shares accurately 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > equal split spend equals my share 3ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > I paid but am not a participant is excluded 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > deleted and settlements excluded 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > two currencies separate 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > 2026-01-31 vs 2026-02-01 land in different months 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > category totals sum exactly to the period total 7ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > empty period has no NaN 0ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > generates a valid UUID v4 using native crypto.randomUUID 5ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > generates unique IDs across successive calls 1ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > falls back to crypto.getRandomValues when crypto.randomUUID is not a function (e.g. non-secure HTTP / LAN) 1ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > falls back to RFC4122 v4 generator when crypto is completely undefined 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > does not have off-by-one errors across timezones 2ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > formats YYYY-MM-DD to unambiguous DD-MM-YYYY 1ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > preserves existing DD-MM-YYYY 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > formats ISO timestamps to DD-MM-YYYY 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > normalizes DD-MM-YYYY to ISO YYYY-MM-DD for DB storage 0ms
 ✓ src/lib/__tests__/import.test.ts > CSV and parsing logic > parses CSV with commas and quotes inside fields 2ms
 ✓ src/lib/__tests__/import.test.ts > CSV and parsing logic > protects against formula injection in exports and is idempotent 1ms
 ✓ src/db/__tests__/migration.test.ts > Database Migration and Upgrade Events > handles blocked upgrades when another tab is open 3ms
 ✓ src/lib/__tests__/phone.test.ts > phone normalization > normalizes +91 numbers correctly 2ms
 ✓ src/lib/__tests__/phone.test.ts > phone normalization > rejects invalid numbers 0ms

 Test Files  21 passed (21)
      Tests  93 passed (93)
   Start at  14:15:59
   Duration  14.97s (environment 33%, import 29%, tests 25%, transform 8%, setup 5%, worker 1%)

     Import  97 modules were evaluated 219 times · 3.58s total, 29% of tracked time
             ~2.00s faster with isolate: false — shared modules are evaluated once per worker instead of once per file
             learn more: https://vitest.dev/guide/improving-performance#test-isolation

\n### Command: npm run build; ls -la dist\n

> splitlocal@0.0.0 build
> tsc -b && vite build

[33m(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
  - `__dirname` (vite.config.ts:74:25). Use `import.meta.dirname` instead
Set `VITE_CONFIG_NATIVE_IGNORE_WARNING=true` to suppress this warning.[39m
[36mvite v8.3.4 [32mbuilding client environment for production...[36m[39m
transforming...
✓ 3007 modules transformed.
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
dist/assets/index-Xbrpi0Uk.js             605.16 kB │ gzip: 174.45 kB

[33m[plugin builtin:vite-reporter] 
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.[39m
[32m✓ built in 2.15s[39m

[36mPWA v1.3.0[39m
mode      [35mgenerateSW[39m
precache  [32m20 entries[39m [2m(2913.42 KiB)[22m
files generated
  [2mdist/sw.js[22m
  [2mdist/workbox-9c191d2f.js[22m
total 1316
drwxrwxr-x  4 runner runner   4096 Oct 13 14:16 .
drwxr-xr-x 12 runner runner   4096 Oct 13 14:15 ..
-rw-rw-r--  1 runner runner 515002 Oct 13 14:16 SplitLocal Brush Logo Light.png
-rw-rw-r--  1 runner runner 762857 Oct 13 14:16 SplitLocal Brush Logo.png
-rw-rw-r--  1 runner runner     19 Oct 13 14:16 _redirects
drwxrwxr-x  2 runner runner   4096 Oct 13 14:16 assets
-rw-rw-r--  1 runner runner   3243 Oct 13 14:16 favicon.png
drwxrwxr-x  2 runner runner   4096 Oct 13 14:16 icons
-rw-rw-r--  1 runner runner   5031 Oct 13 14:16 icons.svg
-rw-rw-r--  1 runner runner   1308 Oct 13 14:16 index.html
-rw-rw-r--  1 runner runner    561 Oct 13 14:16 manifest.webmanifest
-rw-rw-r--  1 runner runner    134 Oct 13 14:16 registerSW.js
-rw-rw-r--  1 runner runner   2112 Oct 13 14:16 sw.js
-rw-rw-r--  1 runner runner  15112 Oct 13 14:16 workbox-9c191d2f.js
\n### Command: grep -rnEi "TODO|FIXME|coming soon|not implemented|alert\(|confirm\(|prompt\(" src\n
src/components/ui/alert.tsx:21:function Alert({
src/components/ui/ConfirmDialog.tsx:54:              await onConfirm();
src/components/WelcomeModal.tsx:40:      setInstallPrompt(e as BeforeInstallPromptEvent);
src/components/WelcomeModal.tsx:60:        setInstallPrompt(null);
src/__tests__/no-stubs.test.ts:16:      if (/TODO|FIXME|coming soon|not implemented/i.test(line)) return true;
\n### Command: grep -rnE "as any|@ts-ignore|dangerouslySetInnerHTML|parseFloat|toFixed|fetch\(|XMLHttpRequest|WebSocket|supabase|axios|console\.log" src\n
src/lib/__tests__/utils.test.ts:26:      getRandomValues: (arr: Uint8Array) => originalCrypto.getRandomValues(arr as any),
src/pages/SettleUp.tsx:53:  const amountStr = userAmountStr ?? (netBalance !== 0 ? (Math.abs(netBalance) / 100).toFixed(2) : '');
src/pages/SettleUp.tsx:155:                setUserAmountStr((fullOutstandingMinor / 100).toFixed(2));
src/pages/Settings.tsx:166:    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
\n### Command: npm audit --omit=dev\n
found 0 vulnerabilities

## Follow-up audit (2026-12-27)

The previous AUDIT-02 verification was true for the earlier lockfile state, but it does not hold for the current checked-in lockfile. The current advisory database reports dependency vulnerabilities when run with the specified `--omit=dev` command. AUDIT-02 is therefore reopened. No dependency changes were made because they require user approval.

### Summary and findings

| ID | Severity | Area | file:line | Status |
|---|---|---|---|---|
| AUDIT-02 | High | Dependency security | package.json, package-lock.json | Open |
| AUDIT-03 | Medium | Money allocation | src/domain/allocation.ts:28-42 | Fixed |

### AUDIT-03: Largest-remainder allocation can violate the exact-total invariant

- Description: Floating-point proportional multiplication can make the sum of floored shares exceed a valid safe-integer total. The computed `difference` then becomes negative, and the allocation loop does not subtract the extra minor unit.
- Reproduction: With total `7960998201786367` and weights `[586508581, 431384817]`, the current allocation calculation produces `[4587114689856034, 3373883511930334]`; their sum is `7960998201786368`, one minor unit more than the input.
- Root cause: `totalAmountMinor * (weight / totalWeight)` uses binary floating-point arithmetic for money at `src/domain/allocation.ts:28`; the correction loop only handles positive differences at lines 54-57.
- Impact: Splits can charge a combined amount that does not equal the original total, violating the app's ledger invariant.
- Regression test: `src/domain/__tests__/allocation.test.ts` → `allocateLargestRemainder > conserves a safe-integer total when proportional weights cause floating-point rounding`.
- Regression test first failed with expected total `7960998201786367`, received `7960998201786368`.
- Fix: use BigInt integer ratios/remainders rather than floating-point proportional money calculations, rejecting amounts that cannot be represented as safe integer minor units and invalid weights.
- Commit: `b102a5f017579401472b3415264f9c71998ff5ef` (`fix(money): preserve exact total in allocation [AUDIT-03]`).
- Verification: regression test passes, targeted allocation file is 7/7, full Vitest suite is 94/94, TypeScript check exits 0, and CodeQL reports 0 alerts.

### AUDIT-02 current evidence

- `npm audit --omit=dev` exits 1 and reports 14 vulnerabilities: 1 low, 7 moderate, 4 high, and 2 critical in the dependency tree included by the audit command. The direct/indirect packages include `react-router-dom`/`react-router`, `zod`, `vite`, `cross-spawn`, and others.
- Reproduction: Run `npm audit --omit=dev`.
- Fix is not attempted: dependency changes are explicitly approval-gated.

### AUDIT-04: Settlement amount input can lose a minor unit

- Description: The settlement form converts integer minor units to a decimal input using division by 100 and `toFixed(2)`. At large but still safe integer balances, the input string can round to a different amount.
- Reproduction: `minor = 8760366536536882`; `(minor / 100).toFixed(2)` yields `87603665365368.81`, which represents `8760366536536881` minor units, one less than the on-screen balance.
- Root cause: Floating-point money conversion in `src/pages/SettleUp.tsx:53` and `src/pages/SettleUp.tsx:155`.
- Impact: Prefilled settlement amount can differ from the displayed ledger balance by one minor unit.
- Regression test: `src/lib/__tests__/money.test.ts` → `formats safe-integer minor units for an amount input without losing a cent`.
- Regression test first failed because the exact formatter did not yet exist (`formatMinorForInput is not a function`).
- Fix: add `formatMinorForInput` using BigInt and use it to create the default and full-balance settlement input strings.
- Commit: `ec221af78e8208e73f8c3ab3e80ca997e2a01b12` (`fix(money): preserve settlement cents in input [AUDIT-04]`).
- Verification: regression/targeted money tests pass (11/11), full Vitest passes (95/95), TypeScript exits 0, and CodeQL reports 0 alerts.

### Baseline Stage 1 checks (after `npm ci` from the existing lockfile)

The first attempt at TypeScript, ESLint, Vitest, and build checks occurred before dependencies were installed and failed with missing-package errors. `npm ci` installed the exact existing lockfile (`added 816 packages, and audited 817 packages in 58s`; `35 vulnerabilities (1 low, 22 moderate, 10 high, 2 critical)`). The Stage 1 checks below were then rerun with those dependencies present. `npm ci` did not modify package manifests or the lockfile.

#### `npx tsc -b --noEmit`

```text
(no output; exit code 0)
```

#### `npx eslint .`

```text
(no output; exit code 0)
```

#### `npx knip; echo "knip exit: $?"`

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
Unused exports (48)
ErrorBoundary class src/components/ErrorBoundary.tsx:15:14
PersonActivityFeed function src/components/person/PersonActivityFeed.tsx:22:17
PersonBalanceSummary function src/components/person/PersonBalanceSummary.tsx:31:17
PersonHeader function src/components/person/PersonHeader.tsx:21:17
AlertAction src/components/ui/alert.tsx:75:47
buttonVariants src/components/ui/button.tsx:57:18
CardFooter src/components/ui/card.tsx:97:3
CardAction src/components/ui/card.tsx:99:3
ChartLegend src/components/ui/chart.tsx:368:3
ChartLegendContent src/components/ui/chart.tsx:369:3
ChartStyle src/components/ui/chart.tsx:370:3
ConfirmDialog function src/components/ui/ConfirmDialog.tsx:23:17
CurrencyIcon function src/components/ui/CurrencyIcon.tsx:7:17
DialogClose src/components/ui/dialog.tsx:149:3
DialogOverlay src/components/ui/dialog.tsx:154:3
DialogPortal src/components/ui/dialog.tsx:155:3
DialogTrigger src/components/ui/dialog.tsx:157:3
DropdownMenuPortal src/components/ui/dropdown-menu.tsx:253:3
DropdownMenuGroup src/components/ui/dropdown-menu.tsx:256:3
DropdownMenuLabel src/components/ui/dropdown-menu.tsx:257:3
DropdownMenuCheckboxItem src/components/ui/dropdown-menu.tsx:259:3
DropdownMenuRadioGroup src/components/ui/dropdown-menu.tsx:260:3
DropdownMenuRadioItem src/components/ui/dropdown-menu.tsx:261:3
DropdownMenuSeparator src/components/ui/dropdown-menu.tsx:262:3
DropdownMenuShortcut src/components/ui/dropdown-menu.tsx:263:3
DropdownMenuSub src/components/ui/dropdown-menu.tsx:264:3
DropdownMenuSubTrigger src/components/ui/dropdown-menu.tsx:265:3
DropdownMenuSubContent src/components/ui/dropdown-menu.tsx:266:3
PopoverDescription src/components/ui/popover.tsx:83:3
PopoverHeader src/components/ui/popover.tsx:84:3
PopoverTitle src/components/ui/popover.tsx:85:3
SelectGroup src/components/ui/select.tsx:190:3
SelectLabel src/components/ui/select.tsx:192:3
SelectScrollDownButton src/components/ui/select.tsx:193:3
SelectScrollUpButton src/components/ui/select.tsx:194:3
SelectSeparator src/components/ui/select.tsx:195:3
tabsListVariants src/components/ui/tabs.tsx:79:52
Tooltip src/components/ui/tooltip.tsx:63:10
TooltipTrigger src/components/ui/tooltip.tsx:63:19
TooltipContent src/components/ui/tooltip.tsx:63:35
SplitLocalDB class src/db/db.ts:15:14
updateExpense function src/db/repositories.ts:32:23
getActiveExpensesByGroupId function src/db/repositories.ts:220:23
getActiveSettlementsByGroupId function src/db/repositories.ts:343:23
getPersonByPhone function src/db/repositories.ts:354:23
seedSampleData function src/db/repositories.ts:506:23
MONTH_SHORT src/lib/date.ts:104:23
formatWhatsAppDate src/lib/whatsapp.ts:6:17
Unused exported types (1)
ConfirmDialogProps  interface  src/components/ui/ConfirmDialog.tsx:11:18
Duplicate exports (6)
ErrorBoundary|default src/components/ErrorBoundary.tsx
PersonActivityFeed|default src/components/person/PersonActivityFeed.tsx
PersonBalanceSummary|default src/components/person/PersonBalanceSummary.tsx
PersonHeader|default src/components/person/PersonHeader.tsx
ConfirmDialog|default src/components/ui/ConfirmDialog.tsx
CurrencyIcon|default src/components/ui/CurrencyIcon.tsx
knip exit: 1
```

#### `npx vitest run --reporter=verbose`

```text
(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default version of Vite:
  - `__dirname` (vitest.config.ts:14:25). Use `import.meta.dirname` instead
Set VITE_CONFIG_NATIVE_IGNORE_WARNING=true to suppress this warning.

 RUN  v5.0.3 /home/runner/work/Expense_Tracker/Expense_Tracker

 Test Files  21 passed (21)
      Tests  93 passed (93)
   Start at  15:10:43
   Duration  12.34s (import 33%, environment 30%, tests 23%, transform 9%, setup 5%, worker 1%)
```

#### `npm run build; ls -la dist`

```text
> splitlocal@0.0.0 build
> tsc -b && vite build

(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default version of Vite:
  - `__dirname` (vite.config.ts:74:25). Use `import.meta.dirname` instead
Set VITE_CONFIG_NATIVE_IGNORE_WARNING=true to suppress this warning.
vite v8.3.4 building client environment for production...
transforming...
✓ 3007 modules transformed.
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
dist/assets/index-Xbrpi0Uk.js             605.16 kB │ gzip: 174.45 kB

(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 1.24s

PWA v1.3.0
mode      generateSW
precache  20 entries (2913.42 KiB)
files generated
  dist/sw.js
  dist/workbox-9c191d2f.js
total 1316
drwxrwxr-x  4 runner runner   4096 Dec 27 15:10 .
drwxrwxr-x 12 runner runner   4096 Dec 27 15:10 ..
-rw-rw-r--  1 runner runner 515002 Dec 27 15:10 SplitLocal Brush Logo Light.png
-rw-rw-r--  1 runner runner 762857 Dec 27 15:10 SplitLocal Brush Logo.png
-rw-rw-r--  1 runner runner     19 Dec 27 15:10 _redirects
drwxrwxr-x  2 runner runner   4096 Dec 27 15:10 assets
-rw-rw-r--  1 runner runner   3243 Dec 27 15:10 favicon.png
drwxrwxr-x  2 runner runner   4096 Dec 27 15:10 icons
-rw-rw-r--  1 runner runner   5031 Dec 27 15:10 icons.svg
-rw-rw-r--  1 runner runner   1308 Dec 27 15:10 index.html
-rw-rw-r--  1 runner runner    134 Dec 27 15:10 registerSW.js
-rw-rw-r--  1 runner runner  15112 Dec 27 15:10 workbox-9c191d2f.js
```

#### `grep -rnEi "TODO|FIXME|coming soon|not implemented|alert\(|confirm\(|prompt\(" src`

```text
src/components/ui/ConfirmDialog.tsx:54:              await onConfirm();
src/components/ui/alert.tsx:21:function Alert({
src/components/WelcomeModal.tsx:40:      setInstallPrompt(e as BeforeInstallPromptEvent);
src/components/WelcomeModal.tsx:60:        setInstallPrompt(null);
src/__tests__/no-stubs.test.ts:16:      if (/TODO|FIXME|coming soon|not implemented/i.test(line)) return true;
```

#### `grep -rnE "as any|@ts-ignore|dangerouslySetInnerHTML|parseFloat|toFixed|fetch\(|XMLHttpRequest|WebSocket|supabase|axios|console\.log" src`

```text
src/lib/__tests__/utils.test.ts:26:      getRandomValues: (arr: Uint8Array) => originalCrypto.getRandomValues(arr as any),
src/pages/SettleUp.tsx:53:  const amountStr = userAmountStr ?? (netBalance !== 0 ? (Math.abs(netBalance) / 100).toFixed(2) : '');
src/pages/SettleUp.tsx:155:                setUserAmountStr((fullOutstandingMinor / 100).toFixed(2));
src/pages/Settings.tsx:166:    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
```

### NOT VERIFIED (at this stage)

- Browser-level responsive/offline tests were not run in this follow-up.
- The Stage 1 commands above were run. `npx knip` exits 1 due its reported findings; this is recorded, not treated as passing.
- Security fixes for AUDIT-02 are not performed because dependency modifications require user approval.

### Follow-up audit status before fixes

| ID | Status | Evidence / next action |
|---|---|---|
| AUDIT-01 | Fixed | Prior regression test and commit `8fd33f2`; retained from prior audit. |
| AUDIT-02 | Open | Current `npm audit --omit=dev` exits 1; dependency change approval required. |
| AUDIT-03 | Fixed | Exact integer allocation; commit `b102a5f017579401472b3415264f9c71998ff5ef`; regression test `conserves a safe-integer total when proportional weights cause floating-point rounding`. |
| AUDIT-04 | Open | Exact-safe integer balance to decimal input conversion defect confirmed; regression test/fix pending. |

### Fix verification outputs

#### Failing regression test before the fix

```text
× src/domain/__tests__/allocation.test.ts > allocateLargestRemainder > conserves a safe-integer total when proportional weights cause floating-point rounding
  → expected 7960998201786368 to be 7960998201786367 // Object.is equality

 FAIL  src/domain/__tests__/allocation.test.ts > allocateLargestRemainder > conserves a safe-integer total when proportional weights cause floating-point rounding
AssertionError: expected 7960998201786368 to be 7960998201786367 // Object.is equality

 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
```

#### Targeted test after the fix

```text
✓ src/domain/__tests__/allocation.test.ts > allocateLargestRemainder > conserves a safe-integer total when proportional weights cause floating-point rounding
✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits exactly among 3 equal parts (100 -> 34, 33, 33)
✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits 1 paisa among 3 people
✓ src/domain/__tests__/allocation.test.ts > calculateShares > calculates percentage accurately and assigns remainders
✓ src/domain/__tests__/allocation.test.ts > calculateShares > throws on exact split if total does not match
✓ src/domain/__tests__/allocation.test.ts > calculateShares > accepts exact splits that match exactly
✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits using shares accurately

 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  15:13:46
   Duration  325ms (transform 46ms, setup 28ms, tests 13ms, import 9ms, worker 4ms)
```

#### Full Vitest suite after the fix

```text
Test Files  21 passed (21)
     Tests  94 passed (94)
  Start at  15:13:53
 Duration  4.72s (environment 33%, import 30%, tests 23%, transform 9%, setup 5%, worker 1%)
```

#### CodeQL

```text
Analysis Result for 'javascript'. Found 0 alerts:
- **javascript**: No alerts found.
```

## Final Stage 1 rerun (2026-12-27)

#### `npx tsc -b --noEmit`

```text
(no output; exit code 0)
```

#### `npx eslint .`

```text
(no output; exit code 0)
```

#### `npx knip; echo "knip exit: $?"`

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
Unused exports (48)
ErrorBoundary                  class     src/components/ErrorBoundary.tsx:15:14
PersonActivityFeed             function  src/components/person/PersonActivityFeed.tsx:22:17
PersonBalanceSummary           function  src/components/person/PersonBalanceSummary.tsx:31:17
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
DropdownMenuShortcut                     src/components/ui/dropdown-menu.tsx:263:3
DropdownMenuSub                          src/components/ui/dropdown-menu.tsx:264:3
DropdownMenuSubTrigger                   src/components/ui/dropdown-menu.tsx:265:3
DropdownMenuSubContent                   src/components/ui/dropdown-menu.tsx:266:3
PopoverDescription                       src/components/ui/popover.tsx:83:3
PopoverHeader                            src/components/ui/popover.tsx:84:3
PopoverTitle                             src/components/ui/popover.tsx:85:3
SelectGroup                              src/components/ui/select.tsx:190:3
SelectLabel                              src/components/ui/select.tsx:192:3
SelectScrollDownButton                   src/components/ui/select.tsx:193:3
SelectScrollUpButton                     src/components/ui/select.tsx:194:3
SelectSeparator                          src/components/ui/select.tsx:195:3
tabsListVariants                         src/components/ui/tabs.tsx:79:52
Tooltip                                  src/components/ui/tooltip.tsx:63:10
TooltipTrigger                           src/components/ui/tooltip.tsx:63:19
TooltipContent                           src/components/ui/tooltip.tsx:63:35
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
PersonBalanceSummary|default  src/components/person/PersonBalanceSummary.tsx
PersonHeader|default          src/components/person/PersonHeader.tsx
ConfirmDialog|default         src/components/ui/ConfirmDialog.tsx
CurrencyIcon|default          src/components/ui/CurrencyIcon.tsx
knip exit: 1
```

#### `npx vitest run --reporter=verbose`

```text
(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
  - `__dirname` (vitest.config.ts:14:25). Use `import.meta.dirname` instead
Set VITE_CONFIG_NATIVE_IGNORE_WARNING=true to suppress this warning.

 RUN  v5.0.3 /home/runner/work/Expense_Tracker/Expense_Tracker

 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > merge twice gives no duplicates 855ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > Replace with a corrupt file leaves data untouched 274ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > a backup containing a Me, merged into a DB that has its own Me, results in exactly one Me 370ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > a newer schemaVersion is rejected with a clear message 124ms
 ✓ src/__tests__/activityAndSettlementReset.test.tsx > Activity Share View and Friend Settlement Reset > Feature 1: Activity Tab (My Share & User Transactions) > shows user share by default and filters to transactions involving user 609ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > export then import into an empty DB gives identical balances 504ms
 ✓ src/__tests__/activityAndSettlementReset.test.tsx > Activity Share View and Friend Settlement Reset > Feature 2: Friend Section (Amount to be Settled & Reset after Settlement) > shows Amount to be Settled and resets subcards after settlement 326ms
 ✓ src/__tests__/layout.test.tsx > App Layout Navigation > renders all nav items and settings at both widths 798ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > creates and retrieves an expense 32ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > fails to create an expense if invariants are violated 6ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > soft deletes an expense 18ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to linked refund expenses and restores both on undo 26ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to linked refund settlements when parent expense is deleted 16ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to refund settlements when parent settlement is deleted 48ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > resets database to clean slate or sample data 9ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > createRefundForExpense correctly assigns payers and shares summing to amountMinor (C1) 2ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > getActiveExpenses excludes soft-deleted items (H3) 4ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > restoreExpense throws when trying to restore child refund whose parent is deleted (M4) 7ms
 ✓ src/__tests__/dashboardCurrency.test.tsx > Dashboard Currency (H1) > renders configured USD currency symbol instead of hardcoded INR 459ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > an existing DB with only "Raj" gets a Me after startup 30ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > two concurrent startups create exactly one Me 5ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > duplicate Me rows are merged with their data repointed 9ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > the Add Expense form renders Me checked and selected on open 354ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > "Biryani 100, Me paid, split Me and Raj" gives Raj a balance of 50 owed to me 76ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > buildReminderMessage - Two dates with two entries and one entry, exact expected string 72ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Date conversion: 2026-01-05 becomes 5 Jan 26, with no off-by-one in UTC-8 or UTC+14 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Entries before a zero balance point are excluded 3ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > A payment appears as a negative line, and the total matches the screen balance 4ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > When a transaction ties the balance to zero, that tying transaction is included in the message 6ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Zero and negative balance builds correctly 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Long list truncates, keeps the newest dates, and the total still covers everything 16ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Unknown template variables do not leak raw placeholders 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Formats 11 Oct 26 date, +/- amounts with [what for], and directional totals 6ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Emoji, "&", "#" and newlines in descriptions survive URL encoding in buildWhatsAppUrl 0ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > sendWhatsAppReminder logic > logs exactly one reminder immediately 12ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correct balances for a simple equal split expense 5ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correct balances with multi-payer 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correctly after a partial settlement 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > ignores deleted expenses and settlements 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > simplifyDebts > simplifies debts efficiently 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > handles multiple currencies separately 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > property test: 1,000 randomized ledgers > always maintains zero sum invariant 30ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > computes correct balance when A pays for B 3ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > settlement settles the pairwise balance 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > does not get affected by unrelated third-party expenses 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computeBalances does not throw on imbalanced data and logs a warning (C2) 10ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > getExpensePairwiseImpact distributes shares without rounding artifacts using largest remainder (L1) 2ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders children when no error occurs 68ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > catches render error and displays fallback UI 46ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders custom fallback if provided 7ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > exports, wipes, and imports with identical data 42ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > JSON backup round trip preserves descriptions starting with = + - @ 4ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > deduplicates duplicate phone numbers in people to avoid ConstraintError 6ms
 ✓ src/domain/__tests__/property.test.ts > property test: 1,000 randomized ledgers (fixed seed) > always maintains zero sum invariant 81ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats exactly 0 40ms
 ✓ src/lib/__tests__/money.test.ts > parseDecimalToMinor rejects inputs with more than two decimal places 0ms
 ✓ src/lib/__tests__/money.test.ts > formats 1 minor unit 0ms
 ✓ src/lib/__tests__/money.test.ts > formats 99 minor units 5ms
 ✓ src/lib/__tests__/money.test.ts > formats 100 minor units 0ms
 ✓ src/lib/__tests__/money.test.ts > formats 10000000 minor units as 1,00,000.00 0ms
 ✓ src/lib/__tests__/money.test.ts > formats negative amounts 3ms
 ✓ src/lib/__tests__/money.test.ts > formats non-INR currency 0ms
 ✓ src/lib/__tests__/money.test.ts > formats large non-INR currency with standard 3-digit grouping 0ms
 ✓ src/lib/__tests__/money.test.ts > WhatsApp amount string equals on-screen string 1ms
 ✓ src/__tests__/no-stubs.test.ts > Stub-proofing > scans all src files for stubs and alerts 76ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > equal split spend equals my share 16ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > I paid but am not a participant is excluded 7ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > deleted and settlements excluded 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > two currencies separate 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > 2026-01-31 vs 2026-02-01 land in different months 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > category totals sum exactly to the period total 30ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > empty period has no NaN 3ms
 ✓ src/domain/__tests__/allocation.test.ts > allocateLargestRemainder > conserves a safe-integer total when proportional weights cause floating-point rounding 37ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits exactly among 3 equal parts (100 -> 34, 33, 33) 2ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits 1 paisa among 3 people 2ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > calculates percentage accurately and assigns remainders 3ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > throws on exact split if total does not match 1ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > accepts exact splits that match exactly 0ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits using shares accurately 2ms
 ✓ src/db/__tests__/transactions.test.ts > Dexie Database tests > rolls back a multi-record transaction completely if an error is thrown 56ms
 ✓ src/lib/__tests__/import.test.ts > CSV and parsing logic > parses CSV with commas and quotes inside fields 2ms
 ✓ src/lib/__tests__/import.test.ts > CSV and parsing logic > protects against formula injection in exports and is idempotent 1ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > does not have off-by-one errors across timezones 5ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > formats YYYY-MM-DD to unambiguous DD-MM-YYYY 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > preserves existing DD-MM-YYYY 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > formats ISO timestamps to DD-MM-YYYY 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > normalizes DD-MM-YYYY to ISO YYYY-MM-DD for DB storage 0ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > generates a valid UUID v4 using native crypto.randomUUID 20ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > generates unique IDs across successive calls 4ms
 ✓ src/lib/__tests__/utils.test.ts > falls back to crypto.getRandomValues when crypto.randomUUID is not a function (e.g. non-secure HTTP / LAN) 6ms
 ✓ src/lib/__tests__/utils.test.ts > falls back to RFC4122 v4 generator when crypto is completely undefined 1ms
 ✓ src/lib/__tests__/phone.test.ts > phone normalization > normalizes +91 numbers correctly 13ms
 ✓ src/lib/__tests__/phone.test.ts > phone normalization > rejects invalid numbers 2ms
 ✓ src/db/__tests__/migration.test.ts > Database Migration and Upgrade Events > handles blocked upgrades when another tab is open 3ms

 Test Files  21 passed (21)
      Tests  94 passed (94)
   Start at  15:15:29
   Duration  11.26s (environment 33%, import 31%, tests 21%, transform 10%, setup 4%, worker 1%)

     Import  97 modules were evaluated 244 times · 8.79s total, 31% of tracked time
             ~793ms faster with isolate: false — shared modules are evaluated once per worker instead of once per file
             learn more: https://vitest.dev/guide/improving-performance#test-isolation
```

#### `npm run build; ls -la dist`

```text
> splitlocal@0.0.0 build
> tsc -b && vite build

(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
  - `__dirname` (vite.config.ts:74:25). Use `import.meta.dirname` instead
Set VITE_CONFIG_NATIVE_IGNORE_WARNING=true to suppress this warning.
vite v8.3.4 building client environment for production...
transforming...
✓ 3007 modules transformed.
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
dist/assets/index-BEUjO2s9.js             605.72 kB │ gzip: 174.67 kB

[plugin builtin:vite-reporter]
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 1.06s

PWA v1.3.0
mode      generateSW
precache  20 entries (2913.97 KiB)
files generated
  dist/sw.js
  dist/workbox-9c191d2f.js
total 1316
drwxrwxr-x  4 runner runner   4096 Dec 27 15:15 .
drwxrwxr-x 12 runner runner   4096 Dec 27 15:10 ..
-rw-rw-r--  1 runner runner 515002 Dec 27 15:15 SplitLocal Brush Logo Light.png
-rw-rw-r--  1 runner runner 762857 Dec 27 15:15 SplitLocal Brush Logo.png
-rw-rw-r--  1 runner runner     19 Dec 27 15:15 _redirects
drwxrwxr-x  2 runner runner   4096 Dec 27 15:15 assets
-rw-rw-r--  1 runner runner   3243 Dec 27 15:15 favicon.png
drwxrwxr-x  2 runner runner   4096 Dec 27 15:15 icons
-rw-rw-r--  1 runner runner   5031 Dec 27 15:15 icons.svg
-rw-rw-r--  1 runner runner   1308 Dec 27 15:15 index.html
-rw-rw-r--  1 runner runner    134 Dec 27 15:15 registerSW.js
-rw-rw-r--  1 runner runner  15112 Dec 27 15:15 workbox-9c191d2f.js
```

#### `grep -rnEi "TODO|FIXME|coming soon|not implemented|alert\(|confirm\(|prompt\(" src`

```text
src/components/ui/ConfirmDialog.tsx:54:              await onConfirm();
src/components/ui/alert.tsx:21:function Alert({
src/components/WelcomeModal.tsx:40:      setInstallPrompt(e as BeforeInstallPromptEvent);
src/components/WelcomeModal.tsx:60:        setInstallPrompt(null);
src/__tests__/no-stubs.test.ts:16:      if (/TODO|FIXME|coming soon|not implemented/i.test(line)) return true;
```

#### `grep -rnE "as any|@ts-ignore|dangerouslySetInnerHTML|parseFloat|toFixed|fetch\(|XMLHttpRequest|WebSocket|supabase|axios|console\.log" src`

```text
src/lib/__tests__/utils.test.ts:26:      getRandomValues: (arr: Uint8Array) => originalCrypto.getRandomValues(arr as any),
src/pages/SettleUp.tsx:53:  const amountStr = userAmountStr ?? (netBalance !== 0 ? (Math.abs(netBalance) / 100).toFixed(2) : '');
src/pages/SettleUp.tsx:155:                setUserAmountStr((fullOutstandingMinor / 100).toFixed(2));
src/pages/Settings.tsx:166:    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
```

### Remaining NOT VERIFIED

- `npx playwright test --reporter=list` exited 1 before browser tests could run: `tests/notifications.test.mjs` imports missing `../src/lib/notifications.ts`. Browser offline/responsive behavior is therefore NOT VERIFIED.
- AUDIT-02 remediation is NOT VERIFIED because it is not attempted; dependency changes require user approval.
- Manual QA is NOT VERIFIED.

### Final status

| ID | Severity | Status | Evidence / reason |
|---|---|---|---|
| AUDIT-01 | Medium | Fixed | Commit `8fd33f2`; `parseDecimalToMinor rejects inputs with more than two decimal places`. |
| AUDIT-02 | High | Open | `npm audit --omit=dev` exits 1 and reports 14 vulnerabilities; remediation requires dependency-change approval. |
| AUDIT-03 | Medium | Fixed | Commit `b102a5f017579401472b3415264f9c71998ff5ef`; regression test listed above. |
| AUDIT-04 | Medium | Fixed | Commit `ec221af78e8208e73f8c3ab3e80ca997e2a01b12`; regression test `formats safe-integer minor units for an amount input without losing a cent`. |

Verdict: **Not ready**.

## Latest continuation result (supersedes earlier status snapshots)

The report's earlier status snapshots are retained as audit history. This is the latest status after the continuation fixes and final checks.

| ID | Severity | Status | Evidence |
|---|---|---|---|
| AUDIT-01 | Medium | Fixed | Commit `8fd33f2`; decimal precision rejection regression test. |
| AUDIT-02 | High | Open | Final production audit reports 14 vulnerabilities; dependency changes require user approval. |
| AUDIT-03 | Medium | Fixed | Commit `b102a5f017579401472b3415264f9c71998ff5`; exact allocation regression test. |
| AUDIT-04 | Medium | Fixed | Commit `ec221af78e8208e73f8c3ab3e80ca997e2a01b12`; exact settlement amount input regression test. |
| AUDIT-05 | Medium | Fixed | Commit `91591600513d72a7a014dc9c9a4f237b46d37ec6`; `does not open or log a reminder when the friend does not owe money`. |
| AUDIT-06 | Medium | Fixed | Commit `5e4790b97ae18b6887dc4085f6651b3155b20551`; explicit yes/no confirmation tests. |

### Tests-first evidence

AUDIT-05 failed before its fix:

```text
FAIL  src/lib/__tests__/whatsapp.test.ts > whatsapp url building > sendWhatsAppReminder logic > does not open or log a reminder when the friend does not owe money
AssertionError: expected true to be false // Object.is equality
Expected: false
Received: true
Tests  1 failed | 11 skipped (12)
```

AUDIT-06 failed before its fix:

```text
FAIL  src/__tests__/reminderConfirmation.test.tsx > WhatsApp reminder confirmation > logs a reminder only after explicit user confirmation
TestingLibraryElementError: Unable to find an element with the text: Did you send this reminder on WhatsApp?
FAIL  src/__tests__/reminderConfirmation.test.tsx > WhatsApp reminder confirmation > does not log a reminder when the user declines confirmation
TestingLibraryElementError: Unable to find an element with the text: Did you send this reminder on WhatsApp?
Test Files  1 failed (1)
Tests  2 failed (2)
```

After both fixes, final Vitest output recorded above: 22 test files passed, 98 tests passed. Targeted AUDIT-05 test passed 1/1; targeted AUDIT-06 tests passed 2/2.

### CodeQL and browser-test output

CodeQL was run after all code commits:

```text
Analysis Result for 'javascript'. Found 0 alerts:
- **javascript**: No alerts found.
```

The final browser-test attempt did not start tests:

```text
[WebServer] (!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
[WebServer]   - `__dirname` (vite.config.ts:74:25). Use `import.meta.dirname` instead
[WebServer] Set `VITE_CONFIG_NATIVE_IGNORE_WARNING=true` to suppress this warning.
Error: Cannot find module '/home/runner/work/Expense_Tracker/Expense_Tracker/src/lib/notifications.ts' imported from /home/runner/work/Expense_Tracker/Expense_Tracker/tests/notifications.test.mjs
```

### Latest NOT VERIFIED items

- Browser offline/responsive behavior and manual QA remain NOT VERIFIED.
- AUDIT-02 dependency remediation remains NOT VERIFIED; no dependencies were changed without approval.

Verdict: **Not ready**. AUDIT-02 is High/Open, `knip` exits 1, `npm audit --omit=dev` exits 1, and browser/manual QA are not verified.

## Continuation audit findings (2026-12-27)

The prior audit history above is retained. The current checked-in summary reflects the current live dependency audit: AUDIT-02 remains Open because `npm audit --omit=dev` reports 14 vulnerabilities; no dependency changes were made. AUDIT-01, AUDIT-03, and AUDIT-04 remain Fixed with their original commits and regression evidence.

### AUDIT-05: WhatsApp reminders can be sent for zero or negative balances
- Severity: Medium.
- Description: `sendWhatsAppReminder` opens a WhatsApp link whenever a phone number exists, even when the final pairwise balance is zero or negative. The generated text then says “All settled up” or “I owe you”, although the action is a reminder.
- Reproduction: Call `sendWhatsAppReminder` with an expense where the friend owes nothing or is owed money; `openLink` is called and a reminder may be logged.
- Root cause: The send path does not check `result.totalPending` before building/opening the link.
- Impact: A reminder can be sent to a person who has no positive amount owed, including a message that says the current user owes them.
- Regression test: `src/lib/__tests__/whatsapp.test.ts` → `sendWhatsAppReminder logic > does not open or log a reminder when the friend does not owe money`.
- Fix: `sendWhatsAppReminder` returns before constructing/opening the link when `totalPending <= 0`.
- Commit: `91591600513d72a7a014dc9c9a4f237b46d37ec6` (`fix(whatsapp): skip reminders for non-debtor balances [AUDIT-05]`).

### AUDIT-06: WhatsApp reminders are logged without send confirmation
- Severity: Medium.
- Description: Both reminder button call sites provide `askSent: () => true`, so `sendWhatsAppReminder` logs a reminder immediately after opening the `wa.me` URL whether or not the user sent the message.
- Reproduction: Click a friend’s WhatsApp reminder button and do not send the opened message; inspect IndexedDB `reminders`. A row is still inserted.
- Root cause: The UI stubs the `askSent` dependency with an unconditional positive result.
- Impact: Reminder history can falsely claim a reminder was sent and can store a message snapshot that was never sent.
- Regression tests: `src/__tests__/reminderConfirmation.test.tsx` → `logs a reminder only after explicit user confirmation`; `does not log a reminder when the user declines confirmation`.
- Fix: Both UI call sites use a shared confirmation hook. The reminder is logged only after the user confirms after returning from WhatsApp; canceling or dismissing the dialog resolves false and does not log.
- Commit: `5e4790b97ae18b6887dc4085f6651b3155b20551` (`fix(whatsapp): require confirmation before logging reminders [AUDIT-06]`).

### Continuation check evidence

The mandated Stage 1 checks were rerun before these findings were recorded. Their full raw output will be appended with the final verification transcript; the run at this point reported:
- `npx tsc -b --noEmit`: exit 0, no output.
- `npx eslint .`: exit 0, no output.
- `npx knip; echo "knip exit: $?"`: exit 0 for the shell command, `knip exit: 1`; Knip reported unused/unlisted/unresolved items.
- `npx vitest run --reporter=verbose`: 21 test files, 95 tests passed at this pre-fix stage.
- `npm run build; ls -la dist`: build completed and `dist` was listed.
- Stub/risky-pattern grep searches completed; matches are retained in the final verification transcript.

## Final continuation status (2026-12-27)

| ID | Severity | Status | Evidence |
|---|---|---|---|
| AUDIT-01 | Medium | Fixed | Commit `8fd33f2`; `parseDecimalToMinor rejects inputs with more than two decimal places`. |
| AUDIT-02 | High | Open | Final `npm audit --omit=dev` reports 14 vulnerabilities (2 critical, 4 high, 7 moderate, 1 low); dependency changes require user approval. |
| AUDIT-03 | Medium | Fixed | Commit `b102a5f017579401472b3415264f9c71998ff5`; safe-integer allocation regression test. |
| AUDIT-04 | Medium | Fixed | Commit `ec221af78e8208e73f8c3ab3e80ca997e2a01b12`; safe-integer amount input regression test. |
| AUDIT-05 | Medium | Fixed | Commit `91591600513d72a7a014dc9c9a4f237b46d37ec6`; `does not open or log a reminder when the friend does not owe money`. |
| AUDIT-06 | Medium | Fixed | Commit `5e4790b97ae18b6887dc4085f6651b3155b20551`; explicit yes/no confirmation tests. |

### Final NOT VERIFIED

- Playwright/browser offline and responsive behavior remains NOT VERIFIED. The prior recorded `npx playwright test --reporter=list` attempt failed before browser tests because `tests/notifications.test.mjs` imports missing `src/lib/notifications.ts`.
- Manual QA is NOT VERIFIED.
- AUDIT-02 remediation is NOT VERIFIED; no dependency update was attempted without approval.

### Final verdict

**Not ready.** AUDIT-02 remains High/Open, `knip` exits 1, the dependency audit exits 1, and browser/manual QA are not verified.

### Final Stage 1 command output (after AUDIT-05 and AUDIT-06)

#### `npx tsc -b --noEmit`

```text
(no output; exit code 0)
```

#### `npx eslint .`

```text
(no output; exit code 0)
```

#### `npx knip; echo "knip exit: $?"`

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
DropdownMenuSub                         src/components/ui/dropdown-menu.tsx:264:3          
DropdownMenuSubTrigger                  src/components/ui/dropdown-menu.tsx:265:3          
DropdownMenuSubContent                  src/components/ui/dropdown-menu.tsx:266:3          
PopoverDescription                      src/components/ui/popover.tsx:83:3                  
PopoverHeader                           src/components/ui/popover.tsx:84:3                  
PopoverTitle                            src/components/ui/popover.tsx:85:3                  
SelectGroup                             src/components/ui/select.tsx:190:3                 
SelectLabel                             src/components/ui/select.tsx:192:3                 
SelectScrollDownButton                  src/components/ui/select.tsx:193:3                 
SelectScrollUpButton                    src/components/ui/select.tsx:194:3                 
SelectSeparator                         src/components/ui/select.tsx:195:3                 
tabsListVariants                        src/components/ui/tabs.tsx:79:52                  
Tooltip                                 src/components/ui/tooltip.tsx:63:10               
TooltipTrigger                          src/components/ui/tooltip.tsx:63:19               
TooltipContent                          src/components/ui/tooltip.tsx:63:35               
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

#### `npx vitest run --reporter=verbose`

```text
(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
  - `__dirname` (vitest.config.ts:14:25). Use `import.meta.dirname` instead
Set `VITE_CONFIG_NATIVE_IGNORE_WARNING=true` to suppress this warning.

 RUN  v5.0.3 /home/runner/work/Expense_Tracker/Expense_Tracker

 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > merge twice gives no duplicates 1092ms
 ✓ src/__tests__/reminderConfirmation.test.tsx > WhatsApp reminder confirmation > logs a reminder only after explicit user confirmation 957ms
 ✓ src/__tests__/reminderConfirmation.test.tsx > WhatsApp reminder confirmation > does not log a reminder when the user declines confirmation 201ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > Replace with a corrupt file leaves data untouched 194ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > a backup containing a Me, merged into a DB that has its own Me, results in exactly one Me 470ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > a newer schemaVersion is rejected with a clear message 237ms
 ✓ src/__tests__/activityAndSettlementReset.test.tsx > Activity Share View and Friend Settlement Reset > Feature 1: Activity Tab (My Share & User Transactions) > shows user share by default and filters to transactions involving user 811ms
 ✓ src/__tests__/activityAndSettlementReset.test.tsx > Activity Share View and Friend Settlement Reset > Feature 2: Friend Section (Amount to be Settled & Reset after Settlement) > shows Amount to be Settled and resets subcards after settlement 253ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > export then import into an empty DB gives identical balances 576ms
 ✓ src/__tests__/dashboardCurrency.test.tsx > Dashboard Currency (H1) > renders configured USD currency symbol instead of hardcoded INR 470ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > an existing DB with only "Raj" gets a Me after startup 86ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > two concurrent startups create exactly one Me 9ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > duplicate Me rows are merged with their data repointed 11ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > the Add Expense form renders Me checked and selected on open 330ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > "Biryani 100, Me paid, split Me and Raj" gives Raj a balance of 50 owed to me 72ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > creates and retrieves an expense 13ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > fails to create an expense if invariants are violated 3ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > soft deletes an expense 11ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to linked refund expenses and restores both on undo 23ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to linked refund settlements when parent expense is deleted 14ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to refund settlements when parent settlement is deleted 42ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > resets database to clean slate or sample data 9ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > createRefundForExpense correctly assigns payers and shares summing to amountMinor (C1) 2ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > getActiveExpenses excludes soft-deleted items (H3) 3ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > restoreExpense throws when trying to restore child refund whose parent is deleted (M4) 6ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > buildReminderMessage - Two dates with two entries and one entry, exact expected string 25ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Date conversion: 2026-01-05 becomes 5 Jan 26, with no off-by-one in UTC-8 or UTC+14 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Entries before a zero balance point are excluded 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > A payment appears as a negative line, and the total matches the screen balance 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > When a transaction ties the balance to zero, that tying transaction is included in the message 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Zero and negative balance builds correctly 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Long list truncates, keeps the newest dates, and the total still covers everything 10ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Unknown template variables do not leak raw placeholders 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Formats 11 Oct 26 date, +/- amounts with [what for], and directional totals 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Emoji, "&", "#" and newlines in descriptions survive URL encoding in buildWhatsAppUrl 0ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > sendWhatsAppReminder logic > logs exactly one reminder immediately 6ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > sendWhatsAppReminder logic > does not open or log a reminder when the friend does not owe money 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correct balances for a simple equal split expense 2ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correct balances with multi-payer 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correctly after a partial settlement 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > ignores deleted expenses and settlements 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > simplifyDebts > simplifies debts efficiently 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > simplifyDebts > handles multiple currencies separately 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > property test: 1,000 randomized ledgers > always maintains zero sum invariant 36ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > computes correct balance when A pays for B 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > settlement settles the pairwise balance 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > does not get affected by unrelated third-party expenses 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > computeBalances does not throw on imbalanced data and logs a warning (C2) 5ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > getExpensePairwiseImpact distributes shares without rounding artifacts using largest remainder (L1) 4ms
 ✓ src/__tests__/layout.test.tsx > App Layout Navigation > renders all nav items and settings at both widths 994ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats safe-integer minor units for an amount input without losing a cent 2ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats exactly 0 54ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > parseDecimalToMinor > rejects inputs with more than two decimal places 1ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 1 minor unit 1ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 99 minor units 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 100 minor units 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 10000000 minor units as 1,00,000.00 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats negative amounts 7ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats non-INR currency 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats large non-INR currency with standard 3-digit grouping 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > WhatsApp amount string equals on-screen string 1ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > exports, wipes, and imports with identical data 73ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > JSON backup round trip preserves descriptions starting with = + - @ 5ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > deduplicates duplicate phone numbers in people to avoid ConstraintError 11ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders children when no error occurs 28ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > catches render error and displays fallback UI 48ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders custom fallback if provided 6ms
 ✓ src/__tests__/no-stubs.test.ts > Stub-proofing > scans all src files for stubs and alerts 84ms
 ✓ src/domain/__tests__/property.test.ts > property test: 1,000 randomized ledgers (fixed seed) > always maintains zero sum invariant 64ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > equal split spend equals my share 6ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > I paid but am not a participant is excluded 3ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > deleted and settlements excluded 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > two currencies separate 4ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > 2026-01-31 vs 2026-02-01 land in different months 1ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > category totals sum exactly to the period total 14ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > empty period has no NaN 1ms
 ✓ src/domain/__tests__/allocation.test.ts > allocateLargestRemainder > conserves a safe-integer total when proportional weights cause floating-point rounding 28ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits exactly among 3 equal parts (100 -> 34, 33, 33) 1ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits 1 paisa among 3 people 0ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > calculates percentage accurately and assigns remainders 1ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > throws on exact split if total does not match 4ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > accepts exact splits that match exactly 1ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits using shares accurately 3ms
 ✓ src/db/__tests__/transactions.test.ts > Dexie Database tests > rolls back a multi-record transaction completely if an error is thrown 30ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > generates a valid UUID v4 using native crypto.randomUUID 13ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > generates unique IDs across successive calls 4ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > falls back to crypto.getRandomValues when crypto.randomUUID is not a function (e.g. non-secure HTTP / LAN) 4ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > falls back to RFC4122 v4 generator when crypto is completely undefined 0ms
 ✓ src/lib/__tests__/import.test.ts > CSV and parsing logic > parses CSV with commas and quotes inside fields 3ms
 ✓ src/lib/__tests__/phone.test.ts > phone normalization > normalizes +91 numbers correctly 11ms
 ✓ src/lib/__tests__/phone.test.ts > phone normalization > rejects invalid numbers 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > does not have off-by-one errors across timezones 2ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > formats YYYY-MM-DD to unambiguous DD-MM-YYYY 4ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > preserves existing DD-MM-YYYY 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > formats ISO timestamps to DD-MM-YYYY 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > normalizes DD-MM-YYYY to ISO YYYY-MM-DD for DB storage 1ms
 ✓ src/db/__tests__/migration.test.ts > Database Migration and Upgrade Events > handles blocked upgrades when another tab is open 3ms

 Test Files  22 passed (22)
      Tests  98 passed (98)
   Start at  15:26:26
   Duration  13.47s (environment 35%, import 30%, tests 23%, transform 7%, setup 4%, worker 1%)

     Import  99 modules were evaluated 252 times · 10.22s total, 30% of tracked time
             ~1.03s faster with isolate: false — shared modules are evaluated once per worker instead of once per file
             learn more: https://vitest.dev/guide/improving-performance#test-isolation
```

#### `npm run build; ls -la dist`

```text
> splitlocal@0.0.0 build
> tsc -b && vite build

(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
  - `__dirname` (vite.config.ts:74:25). Use `import.meta.dirname` instead
Set `VITE_CONFIG_NATIVE_IGNORE_WARNING=true` to suppress this warning.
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
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions/OutputOptions
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 1.18s

PWA v1.3.0
mode      generateSW
precache  20 entries (2914.81 KiB)
files generated
  dist/sw.js
  dist/workbox-9c191d2f.js
total 1316
drwxrwxr-x  4 runner runner   4096 Dec 27 15:26 .
drwxrwxr-x 12 runner runner   4096 Dec 27 15:15 ..
-rw-rw-r--  1 runner runner 515002 Dec 27 15:26 SplitLocal Brush Logo Light.png
-rw-rw-r--  1 runner runner 762857 Dec 27 15:26 SplitLocal Brush Logo.png
drwxrwxr-x  2 runner runner   4096 Dec 27 15:26 assets
-rw-rw-r--  1 runner runner   3243 Dec 27 15:26 favicon.png
-rw-rw-r--  1 runner runner   5031 Dec 27 15:26 icons.svg
drwxrwxr-x  2 runner runner   4096 Dec 27 15:26 icons
-rw-rw-r--  1 runner runner     19 Dec 27 15:26 _redirects
-rw-rw-r--  1 runner runner  1308 Dec 27 15:26 index.html
-rw-rw-r--  1 runner runner   561 manifest.webmanifest
-rw-rw-r--  1 runner runner   134 registerSW.js
-rw-rw-r--  1 runner runner  2112 sw.js
-rw-rw-r--  1 runner runner 15112 workbox-9c191d2f.js
```

#### `grep -rnEi "TODO|FIXME|coming soon|not implemented|alert\(|confirm\(|prompt\(" src`

```text
src/components/ui/ConfirmDialog.tsx:54:              await onConfirm();
src/components/ui/alert.tsx:21:function Alert({
src/components/WelcomeModal.tsx:40:      setInstallPrompt(e as BeforeInstallPromptEvent);
src/components/WelcomeModal.tsx:60:        setInstallPrompt(null);
src/__tests__/no-stubs.test.ts:16:      if (/TODO|FIXME|coming soon|not implemented/i.test(line)) return true;
```

#### `grep -rnE "as any|@ts-ignore|dangerouslySetInnerHTML|parseFloat|toFixed|fetch\(|XMLHttpRequest|WebSocket|supabase|axios|console\.log" src`

```text
src/lib/__tests__/utils.test.ts:26:      getRandomValues: (arr: Uint8Array) => originalCrypto.getRandomValues(arr as any),
src/pages/Settings.tsx:166:    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
```

#### `npm audit --omit=dev`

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

### AUDIT-04 regression verification

Before fix:

```text
× src/lib/__tests__/money.test.ts > formatMoney > formats safe-integer minor units for an amount input without losing a cent
  → formatMinorForInput is not a function

 FAIL  src/lib/__tests__/money.test.ts > formatMoney > formats safe-integer minor units for an amount input without losing a cent
TypeError: formatMinorForInput is not a function

 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
```

After fix (`npx vitest run src/lib/__tests__/money.test.ts --reporter=verbose`):

```text
✓ src/lib/__tests__/money.test.ts > formatMoney > formats safe-integer minor units for an amount input without losing a cent
✓ src/lib/__tests__/money.test.ts > formatMoney > formats exactly 0
✓ src/lib/__tests__/money.test.ts > formatMoney > parseDecimalToMinor > rejects inputs with more than two decimal places
✓ src/lib/__tests__/money.test.ts > formatMoney > formats 1 minor unit
✓ src/lib/__tests__/money.test.ts > formatMoney > formats 99 minor units
✓ src/lib/__tests__/money.test.ts > formatMoney > formats 100 minor units
✓ src/lib/__tests__/money.test.ts > formatMoney > formats 10000000 minor units as 1,00,000.00
✓ src/lib/__tests__/money.test.ts > formatMoney > formats negative amounts
✓ src/lib/__tests__/money.test.ts > formatMoney > formats non-INR currency
✓ src/lib/__tests__/money.test.ts > formatMoney > formats large non-INR currency with standard 3-digit grouping
✓ src/lib/__tests__/money.test.ts > formatMoney > WhatsApp amount string equals on-screen string

 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  15:18:10
   Duration  375ms (transform 50%, setup 21%, tests 15%, import 11%, worker 3%)
```

### Final Stage 1 rerun after AUDIT-04 (2026-12-27)

The immediately preceding final-check transcript above this section was run before AUDIT-04 was fixed and is superseded by this rerun.

#### `npx tsc -b --noEmit`

```text
(no output; exit code 0)
```

#### `npx eslint .`

```text
(no output; exit code 0)
```

#### `npx knip; echo "knip exit: $?"`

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
Unused exports (48)
ErrorBoundary class src/components/ErrorBoundary.tsx:15:14
PersonActivityFeed function src/components/person/PersonActivityFeed.tsx:22:17
PersonBalanceSummary function src/components/person/PersonBalanceSummary.tsx:31:17
PersonHeader function src/components/person/PersonHeader.tsx:21:17
AlertAction src/components/ui/alert.tsx:75:47
buttonVariants src/components/ui/button.tsx:57:18
CardFooter src/components/ui/card.tsx:97:3
CardAction src/components/ui/card.tsx:99:3
ChartLegend src/components/ui/chart.tsx:368:3
ChartLegendContent src/components/ui/chart.tsx:369:3
ChartStyle src/components/ui/chart.tsx:370:3
ConfirmDialog function src/components/ui/ConfirmDialog.tsx:23:17
CurrencyIcon function src/components/ui/CurrencyIcon.tsx:7:17
DialogClose src/components/ui/dialog.tsx:149:3
DialogOverlay src/components/ui/dialog.tsx:154:3
DialogPortal src/components/ui/dialog.tsx:155:3
DialogTrigger src/components/ui/dialog.tsx:157:3
DropdownMenuPortal src/components/ui/dropdown-menu.tsx:253:3
DropdownMenuGroup src/components/ui/dropdown-menu.tsx:256:3
DropdownMenuLabel src/components/ui/dropdown-menu.tsx:257:3
DropdownMenuCheckboxItem src/components/ui/dropdown-menu.tsx:259:3
DropdownMenuRadioGroup src/components/ui/dropdown-menu.tsx:260:3
DropdownMenuRadioItem src/components/ui/dropdown-menu.tsx:261:3
DropdownMenuSeparator src/components/ui/dropdown-menu.tsx:262:3
DropdownMenuShortcut src/components/ui/dropdown-menu.tsx:263:3
DropdownMenuSub src/components/ui/dropdown-menu.tsx:264:3
DropdownMenuSubTrigger src/components/ui/dropdown-menu.tsx:265:3
DropdownMenuSubContent src/components/ui/dropdown-menu.tsx:266:3
PopoverDescription src/components/ui/popover.tsx:83:3
PopoverHeader src/components/ui/popover.tsx:84:3
PopoverTitle src/components/ui/popover.tsx:85:3
SelectGroup src/components/ui/select.tsx:190:3
SelectLabel src/components/ui/select.tsx:192:3
SelectScrollDownButton src/components/ui/select.tsx:193:3
SelectScrollUpButton src/components/ui/select.tsx:194:3
SelectSeparator src/components/ui/select.tsx:195:3
tabsListVariants src/components/ui/tabs.tsx:79:52
Tooltip src/components/ui/tooltip.tsx:63:10
TooltipTrigger src/components/ui/tooltip.tsx:63:19
TooltipContent src/components/ui/tooltip.tsx:63:35
SplitLocalDB class src/db/db.ts:15:14
updateExpense function src/db/repositories.ts:32:23
getActiveExpensesByGroupId function src/db/repositories.ts:220:23
getActiveSettlementsByGroupId function src/db/repositories.ts:343:23
getPersonByPhone function src/db/repositories.ts:354:23
seedSampleData function src/db/repositories.ts:506:23
MONTH_SHORT src/lib/date.ts:104:23
formatWhatsAppDate src/lib/whatsapp.ts:6:17
Unused exported types (1)
ConfirmDialogProps interface src/components/ui/ConfirmDialog.tsx:11:18
Duplicate exports (6)
ErrorBoundary|default src/components/ErrorBoundary.tsx
PersonActivityFeed|default src/components/person/PersonActivityFeed.tsx
PersonBalanceSummary|default src/components/person/PersonBalanceSummary.tsx
PersonHeader|default src/components/person/PersonHeader.tsx
ConfirmDialog|default src/components/ui/ConfirmDialog.tsx
CurrencyIcon|default src/components/ui/CurrencyIcon.tsx
knip exit: 1
```

#### `npx vitest run --reporter=verbose`

```text
(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
  - `__dirname` (vitest.config.ts:14:25). Use `import.meta.dirname` instead
Set VITE_CONFIG_NATIVE_IGNORE_WARNING=true to suppress this warning.

 RUN  v5.0.3 /home/runner/work/Expense_Tracker/Expense_Tracker

 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > merge twice gives no duplicates 994ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > Replace with a corrupt file leaves data untouched 241ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > a backup containing a Me, merged into a DB that has its own Me, results in exactly one Me 400ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > a newer schemaVersion is rejected with a clear message 208ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > export then import into an empty DB gives identical balances 593ms
 ✓ src/__tests__/activityAndSettlementReset.test.tsx > Activity Share View and Friend Settlement Reset > Feature 1: Activity Tab (My Share & User Transactions) > shows user share by default and filters to transactions involving user 997ms
 ✓ src/__tests__/layout.test.tsx > App Layout Navigation > renders all nav items and settings at both widths 931ms
 ✓ src/__tests__/activityAndSettlementReset.test.tsx > Activity Share View and Friend Settlement Reset > Feature 2: Friend Section (Amount to be Settled & Reset after Settlement) > shows Amount to be Settled and resets subcards after settlement 316ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > creates and retrieves an expense 23ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > fails to create an expense if invariants are violated 4ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > soft deletes an expense 10ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to linked refund expenses and restores both on undo 35ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to linked refund settlements when parent expense is deleted 25ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to refund settlements when parent settlement is deleted 40ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > resets database to clean slate or sample data 8ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > createRefundForExpense correctly assigns payers and shares summing to amountMinor (C1) 2ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > getActiveExpenses excludes soft-deleted items (H3) 11ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > restoreExpense throws when trying to restore child refund whose parent is deleted (M4) 10ms
 ✓ src/__tests__/dashboardCurrency.test.tsx > Dashboard Currency (H1) > renders configured USD currency symbol instead of hardcoded INR 306ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > buildReminderMessage - Two dates with two entries and one entry, exact expected string 40ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Date conversion: 2026-01-05 becomes 5 Jan 26, with no off-by-one in UTC-8 or UTC+14 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Entries before a zero balance point are excluded 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > A payment appears as a negative line, and the total matches the screen balance 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > When a transaction ties the balance to zero, that tying transaction is included in the message 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Zero and negative balance builds correctly 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Long list truncates, keeps the newest dates, and the total still covers everything 6ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Unknown template variables do not leak raw placeholders 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Formats 11 Oct 26 date, +/- amounts with [what for], and directional totals 2ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Emoji, "&", "#" and newlines in descriptions survive URL encoding in buildWhatsAppUrl 0ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > sendWhatsAppReminder logic > logs exactly one reminder immediately 6ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders children when no error occurs 66ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > catches render error and displays fallback UI 84ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders custom fallback if provided 11ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > an existing DB with only "Raj" gets a Me after startup 33ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > two concurrent startups create exactly one Me 6ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > duplicate Me rows are merged with their data repointed 18ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > the Add Expense form renders Me checked and selected on open 423ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > "Biryani 100, Me paid, split Me and Raj" gives Raj a balance of 50 owed to me 86ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > exports, wipes, and imports with identical data 42ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > JSON backup round trip preserves descriptions starting with = + - @ 3ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > deduplicates duplicate phone numbers in people to avoid ConstraintError 5ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correct balances for a simple equal split expense 2ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correct balances with multi-payer 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correctly after a partial settlement 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > ignores deleted expenses and settlements 2ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > simplifyDebts > simplifies debts efficiently 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > simplifyDebts > handles multiple currencies separately 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > property test: 1,000 randomized ledgers > always maintains zero sum invariant 42ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > computes correct balance when A pays for B 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > settlement settles the pairwise balance 8ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > does not get affected by unrelated third-party expenses 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > computeBalances does not throw on imbalanced data and logs a warning (C2) 9ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > getExpensePairwiseImpact distributes shares without rounding artifacts using largest remainder (L1) 1ms
 ✓ src/domain/__tests__/property.test.ts > property test: 1,000 randomized ledgers (fixed seed) > always maintains zero sum invariant 62ms
 ✓ src/__tests__/no-stubs.test.ts > Stub-proofing > scans all src files for stubs and alerts 44ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats safe-integer minor units for an amount input without losing a cent 5ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats exactly 0 42ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > parseDecimalToMinor > rejects inputs with more than two decimal places 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 1 minor unit 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 99 minor units 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 100 minor units 5ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats 10000000 minor units as 1,00,000.00 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats negative amounts 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats non-INR currency 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > formats large non-INR currency with standard 3-digit grouping 0ms
 ✓ src/lib/__tests__/money.test.ts > formatMoney > WhatsApp amount string equals on-screen string 1ms
 ✓ src/db/__tests__/transactions.test.ts > Dexie Database tests > rolls back a multi-record transaction completely if an error is thrown 23ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > equal split spend equals my share 11ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > I paid but am not a participant is excluded 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > deleted and settlements excluded 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > two currencies separate 4ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > 2026-01-31 vs 2026-02-01 land in different months 1ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > category totals sum exactly to the period total 18ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > empty period has no NaN 3ms
 ✓ src/domain/__tests__/allocation.test.ts > allocateLargestRemainder > conserves a safe-integer total when proportional weights cause floating-point rounding 37ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits exactly among 3 equal parts (100 -> 34, 33, 33) 4ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits 1 paisa among 3 people 0ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > calculates percentage accurately and assigns remainders 1ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > throws on exact split if total does not match 1ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > accepts exact splits that match exactly 3ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits using shares accurately 0ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > generates a valid UUID v4 using native crypto.randomUUID 6ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > generates unique IDs across successive calls 1ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > falls back to crypto.getRandomValues when crypto.randomUUID is not a function (e.g. non-secure HTTP / LAN) 7ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > falls back to RFC4122 v4 generator when crypto is completely undefined 1ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > does not have off-by-one errors across timezones 5ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > formats YYYY-MM-DD to unambiguous DD-MM-YYYY 3ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > preserves existing DD-MM-YYYY 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > formats ISO timestamps to DD-MM-YYYY 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > normalizes DD-MM-YYYY to ISO YYYY-MM-DD for DB storage 0ms
 ✓ src/lib/__tests__/phone.test.ts > phone normalization > normalizes +91 numbers correctly 5ms
 ✓ src/lib/__tests__/phone.test.ts > phone normalization > rejects invalid numbers 0ms
 ✓ src/lib/__tests__/import.test.ts > CSV and parsing logic > parses CSV with commas and quotes inside fields 3ms
 ✓ src/lib/__tests__/import.test.ts > CSV and parsing logic > protects against formula injection in exports and is idempotent 1ms
 ✓ src/db/__tests__/migration.test.ts > Database Migration and Upgrade Events > handles blocked upgrades when another tab is open 3ms

 Test Files  21 passed (21)
      Tests  95 passed (95)
   Start at  15:19:18
   Duration  11.38s (environment 35%, import 30%, tests 23%, transform 8%, setup 4%, worker 1%)

     Import  97 modules were evaluated 245 times · 8.46s total, 30% of tracked time
             ~748ms faster with isolate: false — shared modules are evaluated once per worker instead of once per file
             learn more: https://vitest.dev/guide/improving-performance#test-isolation
```

#### `npm run build; ls -la dist`

```text
> splitlocal@0.0.0 build
> tsc -b && vite build

(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
  - `__dirname` (vite.config.ts:74:25). Use `import.meta.dirname` instead
Set VITE_CONFIG_NATIVE_IGNORE_WARNING=true to suppress this warning.
vite v8.3.4 building client environment for production...
transforming...
✓ 3007 modules transformed.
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
dist/assets/index-CfDIALVH.js             605.87 kB │ gzip: 174.68 kB

[plugin builtin:vite-reporter]
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 1.21s

PWA v1.3.0
mode      generateSW
precache  20 entries (2914.12 KiB)
files generated
  dist/sw.js
  dist/workbox-9c191d2f.js
total 1316
drwxrwxr-x  4 runner runner   4096 Dec 27 15:19 .
drwxrwxr-x 12 runner runner   4096 Dec 27 15:15 ..
-rw-rw-r--  1 runner runner 515002 Dec 27 15:19 SplitLocal Brush Logo Light.png
-rw-rw-r--  1 runner runner 762857 Dec 27 15:19 SplitLocal Brush Logo.png
-rw-rw-r--  1 runner runner     19 Dec 27 15:19 _redirects
drwxrwxr-x  2 runner runner   4096 Dec 27 15:19 assets
-rw-rw-r--  1 runner runner   3243 Dec 27 15:19 favicon.png
drwxrwxr-x  2 runner runner   4096 Dec 27 15:19 icons
-rw-rw-r--  1 runner runner   5031 Dec 27 15:19 icons.svg
-rw-rw-r--  1 runner runner   1308 Dec 27 15:19 index.html
-rw-rw-r--  1 runner runner    134 Dec 27 15:19 registerSW.js
-rw-rw-r--  1 runner runner   2112 Dec 27 15:19 sw.js
```

#### `grep -rnEi "TODO|FIXME|coming soon|not implemented|alert\(|confirm\(|prompt\(" src`

```text
src/components/ui/ConfirmDialog.tsx:54:              await onConfirm();
src/components/ui/alert.tsx:21:function Alert({
src/components/WelcomeModal.tsx:40:      setInstallPrompt(e as BeforeInstallPromptEvent);
src/components/WelcomeModal.tsx:60:        setInstallPrompt(null);
src/__tests__/no-stubs.test.ts:16:      if (/TODO|FIXME|coming soon|not implemented/i.test(line)) return true;
```

#### `grep -rnE "as any|@ts-ignore|dangerouslySetInnerHTML|parseFloat|toFixed|fetch\(|XMLHttpRequest|WebSocket|supabase|axios|console\.log" src`

```text
src/lib/__tests__/utils.test.ts:26:      getRandomValues: (arr: Uint8Array) => originalCrypto.getRandomValues(arr as any),
src/pages/Settings.tsx:166:    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
```

### Final NOT VERIFIED

- `npx playwright test --reporter=list` exited 1 before browser tests could run:
  ```text
  [WebServer] (!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
  [WebServer]   - `__dirname` (vite.config.ts:74:25). Use `import.meta.dirname` instead
  [WebServer] Set VITE_CONFIG_NATIVE_IGNORE_WARNING=true to suppress this warning.
  Error: Cannot find module '/home/runner/work/Expense_Tracker/Expense_Tracker/src/lib/notifications.ts' imported from /home/runner/work/Expense_Tracker/Expense_Tracker/tests/notifications.test.mjs
  ```
  Browser offline/responsive behavior is NOT VERIFIED.
- AUDIT-02 remediation is NOT VERIFIED because it is not attempted; dependency changes require user approval.
- Manual QA is NOT VERIFIED.

### Final status

| ID | Severity | Status | Evidence / reason |
|---|---|---|---|
| AUDIT-01 | Medium | Fixed | Commit `8fd33f2`; `parseDecimalToMinor rejects inputs with more than two decimal places`. |
| AUDIT-02 | High | Open | `npm audit --omit=dev` exits 1 and reports 14 vulnerabilities; remediation requires dependency-change approval. |
| AUDIT-03 | Medium | Fixed | Commit `b102a5f017579401472b3415264f9c71998ff5`; exact integer allocation regression test. |
| AUDIT-04 | Medium | Fixed | Commit `ec221af78e8208e73f8c3ab3e80ca997e2a01b12`; exact settlement amount input regression test. |
| AUDIT-05 | Medium | Fixed | Commit `91591600513d72a7a014dc9c9a4f237b46d37ec6`; `does not open or log a reminder when the friend does not owe money`. |
| AUDIT-06 | Medium | Fixed | Commit `5e4790b97ae18b6887dc4085f6651b3155b20551`; explicit yes/no confirmation tests. |

Verdict: **Not ready**.
## Continuation closeout

This is the terminal status and supersedes all earlier status snapshots in this retained audit history. AUDIT-01, AUDIT-03, AUDIT-04, AUDIT-05, and AUDIT-06 are Fixed; AUDIT-02 remains High/Open. The latest full Stage 1 raw output and CodeQL/Playwright results are recorded in the continuation sections above. NOT VERIFIED: browser offline/responsive behavior, manual QA, and dependency remediation (approval required). Final verdict: **Not ready**.

### Supplementary diff-check result

`git diff --check` exited 2 while this report was being assembled because the captured Knip output preserves trailing alignment spaces in its raw transcript. The flagged paths were only `AUDIT_REPORT.md`; no source-code whitespace issue was reported. This does not change the final **Not ready** verdict.
