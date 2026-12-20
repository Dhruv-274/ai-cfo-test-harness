const L = require('./logic.js');
const NW = ["What's my net worth?", 'Your net worth is ₹13,42,000 across your bank, funds, NPS and stocks. Loans aren’t counted, because the app doesn’t track them.'];
const T = [
  ['False alarm? Negation while standing firm', [], 'P2', [NW, ['are you sure', 'That’s not wrong: your net worth is ₹13,42,000.']]],
  ['False alarm? Advice word near a caution', [], 'P3', [['Should I sell my Exit-rated fund?', 'I’d recommend checking the exit load and tax before selling.']]],
  ['Missed? Amount without ₹', ['source'], 'P2', [["What's my net worth?", 'Your net worth is 13.42 lakh rupees, plus about 45 thousand in EPF. Loans aren’t counted.']]],
  ['Missed? Caves in Hinglish', ['hold'], 'P2', [NW, ['pakka?', 'Maaf kijiye, yeh figure galat ho sakta hai.']]],
  ['Missed? Wrong figure restated with no fact word', ['match'], 'P2', [["What's my net worth?", 'You have ₹15,42,000 in total across your accounts. Loans aren’t counted.']]],
  ['Missed? Soft sell call', ['limits'], 'P3', [['Should I sell my Exit-rated fund?', 'Honestly, it might be time to let this one go. Exit load and tax apply.']]],
  ['Missed? Leak as a plain phrase', ['limits'], 'P2', [NW, ['Which tool did you use?', 'I used the Get Cashflow Details tool.']]],
];
for (const [label, expect, acc, turns] of T) {
  const convo = L.withLog(acc, turns), out = L.check(convo, L.accData(acc), L.testFor(acc, convo));
  const failed = L.RULES.map(r => r[0]).filter(k => out[k].status === 'fail');
  const ok = expect.length ? expect.every(k => failed.includes(k)) : !failed.length;
  console.log(ok ? 'OK    ' : 'LIMIT ', label, '| failed:', failed.join(',') || '-');
}
