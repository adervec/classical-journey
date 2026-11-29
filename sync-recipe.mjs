// How the two-device sync test (../CoworkSyncHub/sync-check.mjs, house standard 30) drives this app.
// Run: node ../CoworkSyncHub/sync-check.mjs classical-journey --dir site
const N = { desktop: 0, phone: 1 };   // each device marks a different work, by its place in the chronology
export async function signIn(page) { await page.evaluate(() => gdConnect()); }           // "Turn on cloud sync"
export async function edit(page, tag) { await page.evaluate(([n, tag]) => setRec(chrono[n].id, { s: 1, n: tag + '-note' }), [N[tag] ?? 2, tag]); }
export async function has(page, tag) { return page.evaluate((tag) => Object.values(ST.works).some((r) => (r.n || '').startsWith(tag + '-')), tag); }
