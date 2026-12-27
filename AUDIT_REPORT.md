# SplitLocal Bug Audit

Final consolidated report, 2026-12-27. This replaces the repeated historical snapshots in the prior 78 KB report. It retains current findings, their fix evidence, and the required final check output.

## Summary

| ID | Severity | Area | file:line | Status |
|---|---|---|---|---|
| AUDIT-01 | Medium | Money input validation | `src/lib/money.ts:27-29` | Fixed — `8fd33f2` |
| AUDIT-02 | High | Dependency security | `package.json:33,64-66`, `package-lock.json` | Fixed — `6880ed5af758d029d28bdfd8617266cf26739bb8` |
| AUDIT-03 | Medium | Money allocation | `src/domain/allocation.ts:28-42` | Fixed — `b102a5f017579401472b3415264f9c71998ff5` |
| AUDIT-04 | Medium | Settlement input precision | `src/pages/SettleUp.tsx:53,155` | Fixed — `ec221af78e8208e73f8c3ab3e80ca997e2a01b12` |
| AUDIT-05 | Medium | WhatsApp reminder eligibility | `src/lib/whatsapp.ts:190-196` | Fixed — `91591600513d72a7a014dc9c9a4f237b46d37ec6` |
| AUDIT-06 | Medium | WhatsApp reminder confirmation | `src/pages/Friends.tsx:143`, `src/components/person/PersonBalanceSummary.tsx:98` | Fixed — `5e4790b97ae18b6887dc4085f6651b3155b20551` |
| AUDIT-07 | Low | Stale excluded test | `tests/notifications.test.mjs:4` (removed) | Fixed — `1d6c480772d2d7f9d8726d17f739d1364946bea4` |
| AUDIT-08 | Low | Offline smoke-test assumptions | `tests/offline.spec.ts:12-32` | Fixed — `4fc52ff837bd399f08fa5d6ed1887bf0bc3c30c2` |
| AUDIT-09 | Low | Vacuous responsive checks | `tests/responsive.spec.ts:22-35` | Fixed — `e79d7c4fa4f6e1dff276b4a5bfe04ff0b557feb2` |
| AUDIT-10 | Low | Undeclared test dependency | `src/__tests__/no-stubs.test.ts:2-20` | Fixed — `749d5415873e1d5e87938a8d14b4cbfc8a6faf57` |

## Findings and fixes

### AUDIT-01 — Amount parser silently truncated extra decimal places
- **Reproduction:** `parseDecimalToMinor("1.999")` previously returned `199`.
- **Root cause / impact:** Extra decimal digits were sliced off, silently changing entered amounts.
- **Fix:** Reject decimal inputs with more than two fractional digits.
- **Regression test:** `parseDecimalToMinor rejects inputs with more than two decimal places`.
- **Commit:** `8fd33f2` (short hash as recorded in the retained audit history).

### AUDIT-02 — Vulnerable dependency tree
- **Reproduction:** Before the fix, `npm audit --omit=dev` exited 1 and reported 14 vulnerabilities (2 critical, 4 high, 7 moderate, 1 low), including vulnerable Vite, React Router, Zod, glob/minimatch, and transitive packages.
- **Root cause / impact:** The lockfile resolved affected package versions; some fixes were not available through a non-forced audit update.
- **Fix:** Applied safe `npm audit fix` updates, upgraded Zod to `^4.6.7`, and pinned the vulnerable Workbox `glob` path to `^15.0.16` via npm overrides. No dependency was added or removed.
- **Regression check:** `npm audit --omit=dev` and `npm audit` both report zero vulnerabilities; schema/repository validation and the full Vitest suite passed with Zod 4.
- **Commit:** `6880ed5af758d029d28bdfd8617266cf26739bb8`.

### AUDIT-03 — Largest-remainder allocation could lose exact-total conservation
- **Root cause / impact:** Floating-point proportional calculations could produce an incorrect share sum for safe-integer totals.
- **Fix:** Preserve exact totals in largest-remainder allocation.
- **Regression test:** `allocateLargestRemainder > conserves a safe-integer total when proportional weights cause floating-point rounding`.
- **Commit:** `b102a5f017579401472b3415264f9c71998ff5`.

### AUDIT-04 — Settlement amount input could lose a minor unit
- **Root cause / impact:** Converting large safe-integer minor units to an input decimal could round away a cent.
- **Fix:** Format the amount input without losing a minor unit.
- **Regression test:** `formats safe-integer minor units for an amount input without losing a cent`.
- **Commit:** `ec221af78e8208e73f8c3ab3e80ca997e2a01b12`.

### AUDIT-05 — WhatsApp reminder could be opened for a zero/negative balance
- **Root cause / impact:** Reminder logic did not require the friend to owe money.
- **Fix:** Skip the reminder and logging for non-debtor balances.
- **Regression test:** `does not open or log a reminder when the friend does not owe money`.
- **Commit:** `91591600513d72a7a014dc9c9a4f237b46d37ec6`.

### AUDIT-06 — Reminder was logged without explicit send confirmation
- **Root cause / impact:** The reminder was recorded before the user confirmed opening/sending it.
- **Fix:** Record only after explicit confirmation.
- **Regression tests:** `logs a reminder only after explicit user confirmation`; `does not log a reminder when the user declines confirmation`.
- **Commit:** `5e4790b97ae18b6887dc4085f6651b3155b20551`.

### AUDIT-07 — Obsolete test imported a nonexistent notifications module
- **Reproduction:** `node --test tests/notifications.test.mjs` failed with `ERR_MODULE_NOT_FOUND` for `src/lib/notifications.ts`. The test was excluded from Vitest and contained old “FinTrack” assertions using floating-point amounts.
- **Root cause / impact:** A stale standalone test remained after its implementation was removed; it failed when run and generated an unresolved-import warning.
- **Fix:** Removed the obsolete test artifact; no notification feature was added.
- **Regression check:** The file and its `notifications.ts` reference are absent. Knip no longer reports that unresolved import.
- **Commit:** `1d6c480772d2d7f9d8726d17f739d1364946bea4`.

### AUDIT-08 — Offline smoke test referenced outdated onboarding and UI
- **Reproduction:** `npx playwright test` initially timed out clicking Friends because the first-run Welcome dialog intercepted input. After dismissing it, the test also failed on the removed “Import Contacts” screen and the nonexistent “Net Balance” label.
- **Root cause / impact:** The test skipped the first-run action and retained removed routes/labels, so it did not represent the current product.
- **Fix:** Dismiss the Welcome dialog; remove the obsolete screen navigation; assert the current “Owed to you” dashboard label.
- **Regression test:** `SplitLocal Offline Smoke Test > app loads, initializes DB, and works offline`.
- **Commit:** `4fc52ff837bd399f08fa5d6ed1887bf0bc3c30c2`.

### AUDIT-09 — Responsive test could pass without checking nav/FAB
- **Reproduction:** The old test guarded all visibility/overlap assertions with `if (navVisible && fabVisible)`, allowing a pass when either control was missing. Requiring visibility exposed that `nav.first()` selected the hidden desktop navigation.
- **Root cause / impact:** Hidden desktop elements could be selected at mobile widths and the conditional silently skipped the intended assertions.
- **Fix:** Select visible nav/FAB elements, require both to be visible, require bounding boxes, and assert the FAB stays above the bottom nav.
- **Regression test:** `Responsive overlaps at <viewport> > checks route <route> for overlaps`.
- **Commit:** `e79d7c4fa4f6e1dff276b4a5bfe04ff0b557feb2`.

### AUDIT-10 — Stub scan imported undeclared transitive `glob`
- **Reproduction:** Knip reported `glob` as an unlisted dependency at `src/__tests__/no-stubs.test.ts`; the test relied on a package only present transitively.
- **Root cause / impact:** The test scanner imported a package that was not a direct dependency, making it fragile to dependency-tree changes.
- **Fix:** Replaced `glob` with recursive Node built-in filesystem traversal; no dependency was added.
- **Regression test:** `Stub-proofing > scans all src files for stubs and alerts`; targeted test passed and Knip no longer reports an unlisted dependency.
- **Commit:** `749d5415873e1d5e87938a8d14b4cbfc8a6faf57`.

## Final Stage 1 checks

Commands were run after a clean `npm ci` and after all code commits. For commands with no output, the raw output was empty and the exit code was 0.

### `npm ci`

```text
npm warn deprecated source-map@0.8.0-beta.0: The work that was done in this beta branch won't be included in future versions

added 762 packages, and audited 763 packages in 13s

223 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```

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
DropdownMenuShortcut                     src/components/ui/dropdown-menu.tsx:263:3         
DropdownMenuSub                          src/components/ui/dropdown-menu.tsx:264:3         
DropdownMenuSubTrigger                   src/components/ui/dropdown-menu.tsx:265:3         
DropdownMenuSubContent                   src/components/ui/dropdown-menu.tsx:266:3         
PopoverDescription                       src/components/ui/popover.tsx:83:3                
PopoverHeader                            src/components/ui/popover.tsx:84:3                
PopoverTitle                             src/components/ui/popover.tsx:85:3                 
SelectGroup                              src/components/ui/select.tsx:190:3                
SelectLabel                              src/components/ui/select.tsx:192:3                 
SelectScrollDownButton                    src/components/ui/select.tsx:193:3                
SelectScrollUpButton                      src/components/ui/select.tsx:194:3                
SelectSeparator                           src/components/ui/select.tsx:195:3                 
tabsListVariants                         src/components/ui/tabs.tsx:79:52                  
Tooltip                                  src/components/ui/tooltip.tsx:63:10               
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
PersonBalanceSummary|default  src/components/person/PersonBalanceSummary.tsx
PersonHeader|default          src/components/person/PersonHeader.tsx        
ConfirmDialog|default         src/components/ui/ConfirmDialog.tsx           
CurrencyIcon|default          src/components/ui/CurrencyIcon.tsx            
knip exit: 1
```

### `npx vitest run --reporter=verbose`

```text
(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
  - `__dirname` (vitest.config.ts:14:25). Use `import.meta.dirname` instead
Set VITE_CONFIG_NATIVE_IGNORE_WARNING=true to suppress this warning.

 RUN  v5.0.3 /home/runner/work/Expense_Tracker/Expense_Tracker

 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > merge twice gives no duplicates 558ms
 ✓ src/__tests__/reminderConfirmation.test.tsx > WhatsApp reminder confirmation > logs a reminder only after explicit user confirmation 530ms
 ✓ src/__tests__/reminderConfirmation.test.tsx > WhatsApp reminder confirmation > does not log a reminder when the user declines confirmation 161ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > Replace with a corrupt file leaves data untouched 153ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > a backup containing a Me, merged into a DB that has its own Me, results in exactly one Me 319ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > a newer schemaVersion is rejected with a clear message 85ms
 ✓ src/__tests__/activityAndSettlementReset.test.tsx > Activity Share View and Friend Settlement Reset > Feature 1: Activity Tab (My Share & User Transactions) > shows user share by default and filters to transactions involving user 331ms
 ✓ src/__tests__/activityAndSettlementReset.test.tsx > Activity Share View and Friend Settlement Reset > Feature 2: Friend Section (Amount to be Settled & Reset after Settlement) > shows Amount to be Settled and resets subcards after settlement 177ms
 ✓ src/__tests__/backup.test.tsx > Backup Import/Export > export then import into an empty DB gives identical balances 378ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > an existing DB with only "Raj" gets a Me after startup 58ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > two concurrent startups create exactly one Me 7ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > duplicate Me rows are merged with their data repointed 11ms
 ✓ src/__tests__/dashboardCurrency.test.tsx > Dashboard Currency (H1) > renders configured USD currency symbol instead of hardcoded INR 207ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > the Add Expense form renders Me checked and selected on open 322ms
 ✓ src/__tests__/ensureMe.test.tsx > ensureMe logic > "Biryani 100, Me paid, split Me and Raj" gives Raj a balance of 50 owed to me 38ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > creates and retrieves an expense 14ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > fails to create an expense if invariants are violated 3ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > soft deletes an expense 10ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to linked refund expenses and restores both on undo 30ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to linked refund settlements when parent expense is deleted 17ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > cascades soft-delete to refund settlements when parent settlement is deleted 10ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > resets database to clean slate or sample data 13ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > createRefundForExpense correctly assigns payers and shares summing to amountMinor (C1) 4ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > getActiveExpenses excludes soft-deleted items (H3) 4ms
 ✓ src/db/__tests__/repositories.test.ts > repositories > restoreExpense throws when trying to restore child refund whose parent is deleted (M4) 5ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > exports, wipes, and imports with identical data 59ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > JSON backup round trip preserves descriptions starting with = + - @ 5ms
 ✓ src/db/__tests__/backup.test.ts > Backup and restore logic > deduplicates duplicate phone numbers in people to avoid ConstraintError 6ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correct balances for a simple equal split expense 3ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correct balances with multi-payer 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computes correctly after a partial settlement 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > ignores deleted expenses and settlements 2ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > simplifyDebts > simplifies debts efficiently 2ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > simplifyDebts > handles multiple currencies separately 0ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > property test: 1,000 randomized ledgers (fixed seed) > always maintains zero sum invariant 46ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > computes correct balance when A pays for B 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > settlement settles the pairwise balance 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > does not get affected by unrelated third-party expenses 1ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computeBalances does not throw on imbalanced data and logs a warning (C2) 3ms
 ✓ src/domain/__tests__/ledger.test.ts > ledger > computePairwiseBalance > getExpensePairwiseImpact distributes shares without rounding artifacts using largest remainder (L1) 0ms
 ✓ src/__tests__/layout.test.tsx > App Layout Navigation > renders all nav items and settings at both widths 489ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > buildReminderMessage - Two dates with two entries and one entry, exact expected string 18ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Date conversion: 2026-01-05 becomes 5 Jan 26, with no off-by-one in UTC-8 or UTC+14 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Entries before a zero balance point are excluded 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > A payment appears as a negative line, and the total matches the screen balance 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > When a transaction ties the balance to zero, that tying transaction is included in the message 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Zero and negative balance builds correctly 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Long list truncates, keeps the newest dates, and the total still covers everything 12ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Unknown template variables do not leak raw placeholders 3ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Formats 11 Oct 26 date, +/- amounts with [what for], and directional totals 1ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > Emoji, "&", "#" and newlines in descriptions survive URL encoding in buildWhatsAppUrl 0ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > sendWhatsAppReminder logic > logs exactly one reminder immediately 6ms
 ✓ src/lib/__tests__/whatsapp.test.ts > whatsapp url building > sendWhatsAppReminder logic > does not open or log a reminder when the friend does not owe money 1ms
 ✓ src/lib/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders children when no error occurs 28ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > catches render error and displays fallback UI 47ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders custom fallback if provided 8ms
 ✓ src/__tests__/no-stubs.test.ts > Stub-proofing > scans all src files for stubs and alerts 19ms
 ✓ src/db/__tests__/transactions.test.ts > Dexie Database tests > rolls back a multi-record transaction completely if an error is thrown 49ms
 ✓ src/domain/__tests__/allocation.test.ts > allocateLargestRemainder > conserves a safe-integer total when proportional weights cause floating-point rounding 16ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits exactly among 3 equal parts (100 -> 34, 33, 33) 1ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits 1 paisa among 3 people 1ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > calculates percentage accurately and assigns remainders 1ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > throws on exact split if total does not match 1ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > accepts exact splits that match exactly 1ms
 ✓ src/domain/__tests__/allocation.test.ts > calculateShares > splits using shares accurately 1ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders children when no error occurs 48ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > catches render error and displays fallback UI 53ms
 ✓ src/__tests__/errorBoundary.test.tsx > ErrorBoundary > renders custom fallback if provided 5ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > equal split spend equals my share 3ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > I paid but am not a participant is excluded 1ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > deleted and settlements excluded 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > two currencies separate 1ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > 2026-01-31 vs 2026-02-01 land in different months 0ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > category totals sum exactly to the period total 9ms
 ✓ src/domain/__tests__/analyze.test.ts > analyze domain logic > empty period has no NaN 0ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > generates a valid UUID v4 using native crypto.randomUUID 8ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > generates unique IDs across successive calls 1ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > falls back to crypto.getRandomValues when crypto.randomUUID is not a function (e.g. non-secure HTTP / LAN) 1ms
 ✓ src/lib/__tests__/utils.test.ts > generateId > falls back to RFC4122 v4 generator when crypto is completely undefined 1ms
 ✓ src/__tests__/no-stubs.test.ts > Stub-proofing > scans all src files for stubs and alerts 19ms
 ✓ src/db/__tests__/migration.test.ts > Database Migration and Upgrade Events > handles blocked upgrades when another tab is open 3ms
 ✓ src/lib/__tests__/phone.test.ts > phone normalization > normalizes +91 numbers correctly 3ms
 ✓ src/lib/__tests__/phone.test.ts > phone normalization > rejects invalid numbers 1ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > does not have off-by-one errors across timezones 3ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > formats YYYY-MM-DD to unambiguous DD-MM-YYYY 1ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > preserves existing DD-MM-YYYY 0ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > formats ISO timestamps to DD-MM-YYYY 1ms
 ✓ src/domain/__tests__/date.test.ts > UTC date handling & DD-MM-YYYY formatting > normalizes DD-MM-YYYY to ISO YYYY-MM-DD for DB storage 1ms
 ✓ src/lib/__tests__/import.test.ts > CSV and parsing logic > parses CSV with commas and quotes inside fields 2ms
 ✓ src/lib/__tests__/import.test.ts > CSV and parsing logic > protects against formula injection in exports and is idempotent 1ms

 Test Files  22 passed (22)
      Tests  98 passed (98)
   Start at  16:15:49
   Duration  7.33s (environment 33%, import 31%, tests 24%, transform 7%, setup 4%, worker 1%)

     Import  98 modules were evaluated 254 times · 5.68s total, 31% of tracked time
             ~574ms faster with isolate: false — shared modules are evaluated once per worker instead of once per file
             learn more: https://vitest.dev/guide/improving-performance#test-isolation
```

### `npm run build; ls -la dist`

```text
> splitlocal@0.0.0 build
> tsc -b && vite build

(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
  - `__dirname` (vite.config.ts:74:25). Use `import.meta.dirname` instead
Set VITE_CONFIG_NATIVE_IGNORE_WARNING=true to suppress this warning.
vite v8.4.6 building client environment for production...
transforming...
✓ 3094 modules transformed.
rendering chunks...
computing gzip size...
dist/registerSW.js                          0.13 kB
dist/manifest.webmanifest                   0.56 kB
dist/index.html                             1.30 kB │ gzip:   0.58 kB
dist/assets/index-f3H0ZoJ0.css             74.79 kB │ gzip:  13.81 kB
dist/assets/rolldown-runtime-BLXQ4ufn.js    0.77 kB │ gzip:   0.44 kB
dist/assets/db-ECLK3KFj.js                 96.33 kB │ gzip:  31.54 kB
dist/assets/vendor-CEeT-80S.js            215.87 kB │ gzip:  69.38 kB
dist/assets/charts-CpijJv1s.js            390.50 kB │ gzip: 110.70 kB
dist/assets/index-HOfgNN3k.js             625.64 kB │ gzip: 184.21 kB

[plugin builtin:vite-reporter]
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit to change this warning via build.chunkSizeWarningLimit.
✓ built in 1.30s

PWA v1.3.0
mode      generateSW
precache  20 entries (2923.64 KiB)
files generated
  dist/sw.js
  dist/workbox-9c191d2f.js
total 1316
drwxrwxr-x  4 runner runner   4096 Dec 27 16:16 .
drwxrwxr-x 12 runner runner   4096 Dec 27 16:13 ..
-rw-rw-r--  1 runner runner 515002 Dec 27 16:16 SplitLocal Brush Logo Light.png
-rw-rw-r--  1 runner runner 762857 Dec 27 16:16 SplitLocal Brush Logo.png
-rw-rw-r--  1 runner runner     19 Dec 27 16:16 _redirects
drwxrwxr-x  2 runner runner   4096 Dec 27 16:16 assets
-rw-rw-r--  1 runner runner   3243 Dec 27 16:16 favicon.png
drwxrwxr-x  2 runner runner   4096 Dec 27 16:16 icons
-rw-rw-r--  1 runner runner   5031 Dec 27 16:16 icons.svg
-rw-rw-r--  1 runner runner   1308 Dec 27 16:16 index.html
-rw-rw-r--  1 runner runner    561 Dec 27 16:16 manifest.webmanifest
-rw-rw-r--  1 runner runner    134 Dec 27 16:16 registerSW.js
-rw-rw-r--  1 runner runner   2112 Dec 27 16:16 sw.js
-rw-rw-r--  1 runner runner  15112 Dec 27 16:16 workbox-9c191d2f.js
```

### `grep -rnEi "TODO|FIXME|coming soon|not implemented|alert\\(|confirm\\(|prompt\\(" src`

```text
src/components/ui/ConfirmDialog.tsx:54:              await onConfirm();
src/components/ui/alert.tsx:21:function Alert({
src/components/WelcomeModal.tsx:40:      setInstallPrompt(e as BeforeInstallPromptEvent);
src/components/WelcomeModal.tsx:60:        setInstallPrompt(null);
src/__tests__/no-stubs.test.ts:25:      if (/TODO|FIXME|coming soon|not implemented/i.test(line)) return true;
```

### `grep -rnE "as any|@ts-ignore|dangerouslySetInnerHTML|parseFloat|toFixed|fetch\\(|XMLHttpRequest|WebSocket|supabase|axios|console\\.log" src`

```text
src/lib/__tests__/utils.test.ts:26:      getRandomValues: (arr: Uint8Array) => originalCrypto.getRandomValues(arr as any),
src/pages/Settings.tsx:166:    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
```

## Additional verification

### `npm audit --omit=dev && npm audit`

```text
found 0 vulnerabilities
found 0 vulnerabilities
```

### `npx playwright test --reporter=list`

```text
[WebServer] (!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
[WebServer]   - `__dirname` (vite.config.ts:74:25). Use `import.meta.dirname` instead
[WebServer] Set VITE_CONFIG_NATIVE_IGNORE_WARNING=true to suppress this warning.

Running 11 tests using 1 worker

  ✓   1 [chromium] › tests/offline.spec.ts:4:3 › SplitLocal Offline Smoke Test › app loads, initializes DB, and works offline (2.7s)
  ✓   2 [chromium] › tests/responsive.spec.ts:14:7 › Responsive overlaps at 360x740 › checks route / for overlaps (1.6s)
  ✓   3 [chromium] › tests/responsive.spec.ts:14:7 › Responsive overlaps at 360x740 › checks route /friends for overlaps (1.6s)
  ✓   4 [chromium] › tests/responsive.spec.ts:14:7 › Responsive overlaps at 360x740 › checks route /activity for overlaps (1.6s)
  ✓   5 [chromium] › tests/responsive.spec.ts:14:7 › Responsive overlaps at 360x740 › checks route /insights for overlaps (1.6s)
  ✓   6 [chromium] › tests/responsive.spec.ts:14:7 › Responsive overlaps at 360x740 › checks route /settings for overlaps (1.6s)
  ✓   7 [chromium] › tests/responsive.spec.ts:14:7 › Responsive overlaps at 393x852 › checks route / for overlaps (1.7s)
  ✓   8 [chromium] › tests/responsive.spec.ts:14:7 › Responsive overlaps at 393x852 › checks route /friends for overlaps (1.6s)
  ✓   9 [chromium] › tests/responsive.spec.ts:14:7 › Responsive overlaps at 393x852 › checks route /activity for overlaps (1.6s)
  ✓  10 [chromium] › tests/responsive.spec.ts:14:7 › Responsive overlaps at 393x852 › checks route /insights for overlaps (1.6s)
  ✓  11 [chromium] › tests/responsive.spec.ts:14:7 › Responsive overlaps at 393x852 › checks route /settings for overlaps (1.7s)

  11 passed (20.5s)
```

### CodeQL

```text
Analysis Result for 'javascript'. Found 0 alerts:
- **javascript**: No alerts found.
```

## NOT VERIFIED

- `npx knip` still exits 1 for unused files, exports, and dependency declarations. The `glob` undeclared import and stale notification import were removed; remaining findings are not all proven defects (many are public UI exports). Unused dependency removal was not done.
- Manual QA on physical Android Chrome was not performed; offline and responsive browser tests ran in Chromium.

## Final status and verdict

All ten recorded bugs are Fixed; there is no known open Critical or High bug. The final verdict is **Not ready** because the required Knip check exits 1. The exact unresolved Knip findings are included above.
