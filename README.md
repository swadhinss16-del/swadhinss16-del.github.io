# Swadhin Nayak — personal site

A single-page profile site. No build step and nothing to install.

| File | What it is |
|---|---|
| `content.js` | **All resume content**: profile, impact numbers, about, experience, AI projects, education, awards and skills |
| `index.html` | Layout, styles and code. It reads `content.js` |
| `resume.pdf` | The file behind the "Download CV" buttons |
| `avatar.jpg` | Profile photo (square, about 480×480) |
| `check-content.js` | Checks `content.js` for mistakes |
| `classic.html` | The older design |

## When your resume changes

### Option 1: ask Claude (easiest)
Open this `landing-page` folder in Claude Code and type:

```
/update-resume ~/Downloads/MyNewResume.pdf
```

Or just describe it: *"I got promoted to Principal Engineer in March 2027, add it to my site."* Claude updates `content.js`, replaces `resume.pdf`, runs the checker and previews the page.

### Option 2: edit it yourself
1. Open `content.js` and change the text. The comments at the top explain the format.
   - **New job:** copy an existing block in `experience`, paste it at the top, edit it, and set the old job's `end` from `"present"` to its end month, e.g. `"2027-03"`.
   - **New project:** copy a block in `projects` and give it a new `id`.
   - **New award:** add a line to `awards` (and set `count`).
   - **New skill:** add it to a category in `skills`, or add a new category. Each category becomes a tab.
   - Years of experience, the number of companies, job lengths and the awards total update automatically.
2. Replace `resume.pdf` with your new CV, keeping the same file name.
3. Check for mistakes:
   ```
   node check-content.js
   ```
4. Preview it:
   ```
   python3 -m http.server 5173
   ```
   Then open http://localhost:5173.

## Things that are *not* in content.js
Edit these in `index.html` if they need to change:
- `<title>` and the meta description (lines 6–7), used by Google and link previews
- **Featured** carousel, **Activity** posts, **Services** cards, and the contact form's service list

## Publishing
Upload the whole folder to any static host: GitHub Pages, Netlify or Vercel. After an update, upload it again, or push to GitHub if the site is connected to it.
