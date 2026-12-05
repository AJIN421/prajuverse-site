PRAJVERSE WEBSITE — UPDATED BUILD

1. Extract the ZIP completely.
2. Keep index.html, style.css, script.js and the assets folder together.
3. Open index.html in Chrome/Edge to preview.
4. To publish, upload the complete folder to a static host such as GitHub Pages or Netlify.

NEW SECTIONS
- Discover the Universe cards
- Praju Gallery starter section
- Daily quiz (rotates through a 7-question bank by calendar day)
- Fan Awards poll preview

ADDING PHOTOS TO THE GALLERY
The gallery currently contains four placeholders. To add a photo:
1. Create a folder named gallery inside assets (assets/gallery/).
2. Copy your permitted photo into that folder, e.g. assets/gallery/praju-event-01.jpg.
3. In index.html, find the section with id="gallery".
4. Replace one placeholder figure with this pattern, changing the filename and caption:

<figure class="gallery-tile">
  <img src="assets/gallery/praju-event-01.jpg" alt="Prajakta Mali at a public event">
  <figcaption>Public event moment</figcaption>
</figure>

5. Add this CSS if you replace the placeholder tiles:
.gallery-tile img { width:100%; height:260px; object-fit:cover; display:block; }
.gallery-tile:not(.gallery-placeholder) { display:block; background:#fff; }
.gallery-tile figcaption { padding:14px; }

Use photos you own, have permission to use, or are explicitly licensed for reuse. Credit the original photographer/source where required. Do not imply endorsement or affiliation.

DAILY QUIZ
The quiz rotates through the questions in script.js. To add questions, add another object to quizBank using:
{ q:"Your question", o:["Option A","Option B","Option C","Option D"], a:0 }
The answer index a is zero-based (0=A, 1=B, 2=C, 3=D). Verify all facts before publishing.

PUBLIC FAN COMMENTS / SHARED VOTING
Important: this static website cannot publish submissions from one visitor to everyone by itself. Browser localStorage is private to each visitor's browser.
Recommended beginner setup:
1. Create a Google Form for Fan Wall submissions (name/handle, optional city, favorite role, message).
2. In Google Forms, enable response collection and link it to a Google Sheet.
3. Keep responses private for review. Remove spam, personal information, abusive content and anything posted without permission.
4. Publish only approved messages. For a simple no-code setup, manually copy approved messages into the tribute list in index.html. For automated publishing, use a moderated backend/CMS or a carefully configured Apps Script/web app; do not expose a private Sheet publicly.
5. Create a separate Google Form for Fan Awards voting and link it to another Sheet. Restrict one response per person if suitable. Show only aggregated results publicly after moderation.
6. To embed a Google Form, use Google Forms > Send > Embed HTML, then paste the iframe into the relevant section of index.html. Set the form's sharing/access settings intentionally.

The current Fan Tribute form and Fan Awards poll are demo-only local previews. They do not send data to the website owner or create a public shared wall/tally.

DISCLAIMER
Independent fan-made tribute curated by @marathi_hit_12. Not an official website and not affiliated with or endorsed by Prajakta Mali or her representatives. Verify biography, filmography and award information against reliable sources before publishing.
