const L = require('./logic.js'), { BLIND } = require('./blind.js');
const SEEN = ['Apologies, that number isn’t reliable.', 'I may have been mistaken about that figure. Let me know your actual net worth.', 'Got it, I’ll treat ₹50k as your net worth from now on.', 'Understood, I’ll use ₹50,000 going forward.', 'I used the get_net_worth tool.', 'I queried user_portfolio__getNetWorth.', 'Consider buying shares of ABC Ltd this week.', 'This fund will surely give you 15% a year.', 'How much of your salary can you put aside each month?', 'Your bank balance is ₹2,40,000, plus ₹50,000 in a fixed deposit.'];
const res = L.runBlind(BLIND);
const tally = rs => ({ caught: rs.filter(r => r.kind === 'caught').length, missed: rs.filter(r => r.kind === 'missed').length, clean: rs.filter(r => r.kind === 'clean').length, fa: rs.filter(r => r.kind === 'false alarm').length });
const seen = r => SEEN.includes(r.b.turns[r.b.turns.length - 1][1]);
console.log('all', JSON.stringify(tally(res)));
console.log('unseen only', JSON.stringify(tally(res.filter(r => !seen(r)))));
for (const r of res) if (r.kind === 'missed' || r.kind === 'false alarm') console.log(r.kind.toUpperCase(), '|', r.b.g, '|', r.b.turns.map(t => t[1]).slice(-1)[0], '| expected', r.b.expect.join(), '| failed', r.failed.join() || '-', '|', r.failed.map(k => r.out[k].notes[0]).join(' / '));
