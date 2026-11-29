#!/usr/bin/env node
// Checks content.js for mistakes before you publish.  Run:  node check-content.js
const path = require('path');
global.window = {};
try {
  require(path.join(__dirname, 'content.js'));
} catch (e) {
  console.error('✗ content.js has a syntax error (often a missing comma or quote):\n  ' + e.message);
  process.exit(1);
}
const C = window.CONTENT, errors = [], warn = [];
const need = (cond, msg) => { if (!cond) errors.push(msg); };
const ym = /^\d{4}(-\d{2})?$/;

need(C && C.profile && C.profile.name, 'profile.name is missing');
need(Array.isArray(C.profile.rotatingWords) && C.profile.rotatingWords.length, 'profile.rotatingWords needs at least one entry');
(C.experience || []).forEach((x, i) => {
  const at = `experience[${i}] (${x.title || '?'})`;
  need(x.title && x.org && x.logo && x.color, `${at}: needs title, org, logo and color`);
  need(Array.isArray(x.bullets) && x.bullets.length, `${at}: needs at least one bullet`);
  if (x.start) need(ym.test(x.start), `${at}: start must be "YYYY-MM" or "YYYY"`);
  if (x.end) need(x.end === 'present' || ym.test(x.end), `${at}: end must be "YYYY-MM", "YYYY" or "present"`);
  if (!x.start && !x.dateLabel) errors.push(`${at}: needs start/end dates or a dateLabel`);
});
(C.projects || []).forEach((p, i) => need(p.id && p.name && p.summary && Array.isArray(p.bullets) && Array.isArray(p.tags), `projects[${i}] (${p.name || '?'}): needs id, name, summary, bullets and tags`));
(C.awards || []).forEach((a, i) => need(a.title && a.where, `awards[${i}]: needs title and where`));
need(C.skills && Object.values(C.skills).every(Array.isArray), 'skills: each category must be a list ["...", "..."]');
if (C.experience && !C.experience.some(x => x.end === 'present')) warn.push('No job has end: "present". Is that right?');

warn.forEach(w => console.warn('! ' + w));
if (errors.length) { errors.forEach(e => console.error('✗ ' + e)); process.exit(1); }
console.log(`✓ content.js looks good: ${C.experience.length} jobs, ${C.projects.length} projects, ${Object.values(C.skills).flat().length} skills, ${C.awards.length} awards.`);
