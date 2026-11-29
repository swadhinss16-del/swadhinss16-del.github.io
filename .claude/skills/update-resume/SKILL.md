---
name: update-resume
description: Update the personal landing page from a new resume PDF or from described changes (new job, promotion, project, award, skill). Use when the user says they updated their resume, changed jobs, or wants the website brought up to date.
---

# Update the landing page from a resume

All resume-driven content lives in `content.js` in this folder. `index.html` only renders it, so **edit `content.js`, not `index.html`**, unless the change is to something listed under "Not in content.js" below.

## Steps

1. **Get the source.** If the user gave a PDF path (in the arguments or the message), read the whole PDF. If they described changes in words, use those. If neither, ask for one.
2. **Read `content.js`** and compare it with the source. Make a short list of the differences: new or changed jobs, titles, dates, bullets, metrics, education, awards, skills.
3. **Edit `content.js`** to match, following its comments:
   - Dates are `"YYYY-MM"`, and `"present"` for the current job. Newest job first. A real employer gets `company: true` and a `short` name. The years, company count, job lengths and award count are all calculated, so don't hard-code them.
   - Use `**bold**` for the key metric in a bullet, and put extra bullets in `more`.
   - If the current employer or title changes, also update `profile.title`, `profile.headline`, `profile.currentOrg`, `profile.terminal.role`, the `about` paragraphs and the `impact` numbers.
   - Keep the user's wording and numbers. **Never invent metrics, employers, dates or awards.** If something is ambiguous, ask.
   - Don't remove existing entries (AI projects, skills, the "Independent AI projects" entry) unless the user asks. Ask before changing anything that isn't on the resume.
   - Add new skills to the right category in `skills`, or create a new category. Add new projects to `projects`.
4. **Copy the new PDF** over `resume.pdf` in this folder (`cp "<path>" resume.pdf`). If they sent a new photo, crop it to a square around the face, resize it to about 480px, and save it as `avatar.jpg`.
5. **Validate:** run `node check-content.js`. Fix anything it reports.
6. **Not in content.js** (in `index.html`; update only if affected): `<title>` and meta description at the top, the Featured carousel, the Activity posts, the Services cards and the contact form's service list.
7. **Preview:** start the `landing-page` preview server (or `python3 -m http.server 5173` in this folder), reload, check there are no console errors, and check the Experience, AI projects and header sections.
8. **Report** a short list of what changed, and anything you didn't change because it wasn't clear.
