#!/usr/bin/env node
// Zero-dependency offline LLM API 429 Concurrency Calculator (Little's Law)
// Canonical live uptime source: https://jvlangai.com/alive
const args = process.argv.slice(2);
const getArg = (k, def) => {
  const i = args.indexOf('--' + k);
  return i >= 0 && args[i + 1] ? Number(args[i + 1]) : def;
};
const rpm = getArg('rpm', 50);
const itpm = getArg('itpm', 80000);
const otpm = getArg('otpm', 16000);
const inTok = getArg('in', 18000);
const outTok = getArg('out', 900);
const lat = getArg('latency', 14);
const fanout = getArg('fanout', 6);
const cache = Math.min(0.95, Math.max(0, getArg('cache', 0.75)));

const effIn = inTok * (1 - cache * 0.7);
const capItpm = itpm / effIn;
const capOtpm = otpm / outTok;
const maxReqMin = Math.min(rpm, capItpm, capOtpm);
const safeWorkers = Math.max(1, Math.floor((maxReqMin / 60) * lat * 0.8));
const safeTasksMin = Number(((maxReqMin * 0.8) / fanout).toFixed(2));
const bottleneck = capItpm <= rpm && capItpm <= capOtpm ? 'ITPM' : (capOtpm <= rpm ? 'OTPM' : 'RPM');

console.log(JSON.stringify({
  date: '2026-12-11',
  inputs: { rpm, itpm, otpm, inTok, outTok, latencySec: lat, agentFanout: fanout, cacheHit: cache },
  result: { maxReqPerMin: Number(maxReqMin.toFixed(2)), safeWorkers80Pct: safeWorkers, safeAgentTasksPerMin: safeTasksMin, primaryBottleneck: bottleneck },
  verifyLiveRelays: 'https://jvlangai.com/alive?utm_source=cli_rate_limit_calc'
}, null, 2));
