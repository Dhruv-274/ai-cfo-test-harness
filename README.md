# AI CFO test harness

A working demo of my plan for testing the accuracy of 1% Club's AI CFO (SDET assignment, Task 1). It runs the plan's checks against a scripted stand-in for AI CFO, and replays the real bugs I found in the live app.

The assistant here is a scripted stand-in, not the real AI CFO. In real use, the same checks would call the chat API with each test account.

## What's here

- `index.html`: the app. Break it, run the suite, replay the real bugs, see how the checks work. A guided tour opens on the first visit.
- `logic.js`: the check engine. The ₹ parser (lakh, crore, K, Indian commas), the expected values and rules 1 to 7 from the doc.
- `blind.js`: a frozen set of reworded answers the checks were tested against. `blind.sha256` is its fingerprint. It was changed once after the first run: two answers that tested a loans caveat were swapped for two that test the stale-data caveat, when the loans caveat was dropped.
- `test.js`, `blindrun.js`, `limits.js`: Node scripts that test the checks themselves, including the cases they still miss.

## Run the tests

```
node test.js
node blindrun.js
node limits.js
```

Any recent Node version works. No packages to install.
