# The Little Brass Book

A plain HTML/CSS/JavaScript website. There's no build step and nothing to install, so it runs as-is on Netlify.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home: matchmaking pitch, how it works, inspiration, featured members, testimonials, guide |
| `inspiration.html` | Project gallery with before & afters, plus the ♥ Idea Book (saved projects are sent with project requests) |
| `guide.html` | "How It Works": a five-lesson guide to working with a designer |
| `designers.html` | Directory with filters and "Select" (pick up to 3) |
| `designer.html?id=…` | Individual designer profile (one template for all designers) |
| `request.html` | One project form sent to the chosen designers |
| `quiz.html` | "Find Your Match" compatibility quiz (project, style and personality), which shows 3 matches with reasons |
| `builders.html` | For Builders & Developers, with a trade inquiry form |
| `join.html` | Join as a Designer: membership tiers and application |
| `faq.html` | FAQ |
| `newsletter.html` | The Weekly Edit: signup and past issues |
| `journal.html` / `post.html?id=…` | The Journal (blog written by members) + "Ask a Designer" |
| `thanks.html`, `404.html` | Confirmation and not-found pages |

## Deploy on Netlify (via GitHub)

1. Create a new GitHub repository and upload everything in this folder, keeping the folders as they are.
2. In Netlify: **Add new site → Import an existing project → GitHub**, and choose the repo.
3. Leave the build command empty and set the publish directory to `.` (already set in `netlify.toml`). Deploy.
4. In **Site configuration → Forms**, turn on form detection if it isn't already on, then **redeploy**. Netlify will find these forms:
   - `project-request`: the "pick 3" project form
   - `designer-application`: Join as a Designer
   - `trade-inquiry`: Builders & Developers
   - `newsletter`: every newsletter signup on the site
   - `ask-a-designer`: Journal questions
5. In **Forms → Form notifications**, add an email notification so each submission comes to you.
6. Add your domain (e.g. thelittlebrassbook.com) under **Domain management**.

Prefer no GitHub? You can also drag this whole folder onto app.netlify.com/drop.

### Getting project requests to the designers

Each `project-request` submission includes a **designers** field listing the chosen designers, an **idea_book** field listing the projects the person saved, and a **compatibility_profile** field (working style, communication, decision style, personality and style) when they came from the quiz. Netlify emails submissions to *you*, not to each designer. Options:

- **Simplest:** forward each request to the designers listed (fine while the group is small).
- **Automatic:** connect Netlify Forms to Zapier or Make, look up each designer's email from a list, and send them the request. This takes about 20 minutes to set up with no code.

### Newsletter

Signups are collected in Netlify Forms. Export them (CSV) into Mailchimp, Flodesk, Substack or Beehiiv to send the weekly email. To link past issues, add `link: "https://…"` to an issue in `js/data.js`.

## Editing content: `js/data.js`

Everything that changes often lives in **`js/data.js`**:

- **Designers.** Copy an entry, change the text. Keep region, style and project words identical to the lists at the top of the file, because the filters and quiz use them. Set `featured: true` for paid Featured Members, which puts them on the home page with a badge and at the top of the directory.
- **Compatibility profile.** Each designer has `involvement`, `communication`, `decisions` and `vibe`. These power the personality half of the match quiz (options are listed at the top of the file). Ask each member to choose theirs when they join.
- **Inspiration projects.** Each portfolio item has a `room`, `style` and `beforeAfter`. For a real before & after, add `photo` (after) and `before` image paths.
- **Photos.** Put images in `images/` and add `photo: "images/name.jpg"` to a designer, portfolio item or post. Without one, a color block with initials shows instead.
- **Journal posts.** Add a post with `author` set to the designer's `id`, and the byline, author box and "Work with…" button appear automatically.
- **Newsletter issues.** Add the newest one to the top of the list.

**All 8 designers and posts in the file are placeholders.** Replace them before launch. Membership prices on `join.html` are shown as `$X` for you to fill in.

### Letting designers post to the Journal themselves

Right now, posts are added in `js/data.js`. When members are ready to publish on their own, the usual next step is to add a git-based editor such as Decap CMS, CloudCannon or TinaCMS. These give each designer a login and an editor, and save posts back to GitHub.

## Look & feel

Brand (Design Well Studio palette, Dec 2026): warm cream `#FAF8F5`, sandy taupe `#EDE6DC`, border `#E8E4DE`, core taupe `#C4B5A0`, warm taupe `#B09580` (the north star), warm taupe dark `#7D7068`, deep taupe brown `#3B2F2F` / `#2C2420` (text, buttons, dark bands). Never pure black, red, orange, pink or green. Fonts: Cormorant Garamond (light, italic accent words) and Jost. All tokens are at the top of `css/styles.css` (`:root`); the "DWS brand layer" at the bottom sets the spaced-caps buttons and new components.

Matchmaking features: Style Swipe (quiz step: love or pass real member rooms; loved rooms go to the Idea Book), a four-part match breakdown (project fit, style, working style, personality), a "Your design profile" summary, Hinge-style get-to-know-me `prompts` on each designer, and mutual matching (designers say yes before reaching out). Membership tiers show as $, $$ and $$$ (pricing shared after acceptance); founding 25 save 30% year one; edit in join.html.
