"use strict";
document.body.classList.toggle("compact",new URLSearchParams(location.search).get("compact")==="1");
async function loadRecord() {
  try {
    const response = await fetch('/recorded-example.json');
    if (!response.ok) throw new Error('The archived record could not be loaded.');
    const r = await response.json();
    document.getElementById('metadata').textContent = `Case ${r.case_id} | HTTP ${r.http_status} | ${r.policy} | ${r.visited_nodes.join(', ')}`;
    document.getElementById('question').textContent = r.question;
    document.getElementById('answer').textContent = r.answer.split(/\n\s*\n/)[0].trim();
    const ms = n => new Intl.NumberFormat('en-US',{maximumFractionDigits:1}).format(n);
    document.getElementById('timings').textContent = `Retrieval ${ms(r.retrieval_ms)} ms | Generation ${ms(r.generation_ms)} ms | Client ${ms(r.client_ms)} ms`;
    document.getElementById('record-note').textContent = `Recorded ${r.recorded_at_utc.slice(0,10)}. Answer excerpt only; the full response is retained in the source JSON. No new live query.`;
    document.body.dataset.ready = 'true';
  } catch(error) { document.getElementById('metadata').textContent = error.message; }
}
loadRecord();
