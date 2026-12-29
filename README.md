# Personal Portfolio

A single-page portfolio built with HTML, Tailwind CSS, and vanilla JavaScript. It is a static site with one Vercel serverless function for the contact form.

## 1. Replace the remaining placeholders

The name is already set to **Iverson C. Cabangis**. Search and replace these values before you deploy:

| Placeholder | Where it appears |
| --- | --- |
| `your.email@example.com` | Contact section, `mailto:` link, contact form fallback |
| `https://github.com/your-github-username` | Contact section |
| `https://www.linkedin.com/in/your-linkedin-handle` | Contact section |

Then add your resume as `resume.pdf` in the project root. The hero button links to `/resume.pdf`.

## 2. Set up the contact form email

The form posts to `/api/contact`, which sends the message through [Resend](https://resend.com). The API key stays on the server and never reaches the browser. Replies go to the visitor's email address.

1. Create a free Resend account at <https://resend.com/signup>.
2. Create an API key at <https://resend.com/api-keys>.
3. For a quick test, use `onboarding@resend.dev` as the sender and your Resend account email as the recipient. Resend only allows this test sender to send to your own account email.
4. For production, add and verify a domain at <https://resend.com/domains>, then use an address on that domain as the sender.
5. Add these environment variables in Vercel: **Project → Settings → Environment Variables**.

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | Your Resend API key (`re_...`) |
| `CONTACT_TO_EMAIL` | The inbox that receives messages |
| `CONTACT_FROM_EMAIL` | A verified sender, for example `Portfolio <hello@yourdomain.com>` |

Redeploy after you add the variables. If they are missing, the form shows: "The contact form is not set up yet." It does not show a false success message.

The function has a hidden honeypot field, server-side validation, and a message length limit. For stronger spam protection, add a captcha or rate limiting later.

## 3. Deploy to Vercel

1. Push this folder to a Git repository.
2. Import the repository at <https://vercel.com/new>.
3. Keep the framework preset as **Other**. No build command is needed because `styles.css` is already compiled and committed.
4. Add the three environment variables above.
5. Deploy.

`/api/contact.js` is detected automatically as a Vercel Function. The contact form needs the deployed site or the Vercel CLI; a plain static file server does not run the API route.

## 4. Run locally

Install the development dependency and rebuild the stylesheet when you change classes:

```bash
npm install
npm run css
```

To test the site and the contact API together, use the Vercel CLI:

```bash
npx vercel dev
```

Create a `.env.local` file from `.env.example` first. The Vercel CLI loads local environment variables for `vercel dev`.

For a quick static preview without the contact API, any static server works, for example:

```bash
npx serve .
```

## 5. Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and content |
| `script.js` | Project data, filtering, dialog, skill explorer, demo, theme, menu, form, and other interactions |
| `src/input.css` | Tailwind source and component styles |
| `styles.css` | Compiled stylesheet used by the page |
| `tailwind.config.js` | Tailwind theme and content paths |
| `api/contact.js` | Vercel Function that validates the form and sends email with Resend |
| `favicon.svg` | Site icon |
| `assets/iverson-cabangis.jpg` | Original portrait, shown when the Doomsday effect is off |
| `assets/iverson-cabangis-doom.jpg` | Portrait with the silver mask, dark green hooded cloak, and dark chainmail armor with silver clasps, shown when the Doomsday effect is on |
| `assets/doom-mask.png` | Transparent mask layer used for the 3D fly-on animation |
| `assets/doom-suit.webp` | Transparent fitted suit layer used for the 3D suit fly-on animation |
| `assets/iverista-cover.webp` | Iverista cover image used on its project card and detail view |
| `assets/at-eagles-cover.webp` | A&T Eagles cover image used on its project card and detail view |
| `.env.example` | Example environment variables |

## Skill-to-project links

The skill explorer only links skills that the project details support:

- **Vercel:** Iverista, A&T Eagles
- **Django:** Internal Transmittal, External Transmittal, CDC Picture Finder, HR ID Generator, PDD System
- **MySQL:** Internal Transmittal

All other skills show: "No project in the details provided is linked to this skill." Tailwind CSS and SMTP email appear as project tools, but they are not in the skills list, so they are not used as skill filters.

## Interactions to try

- Filter projects by **All**, **Live websites**, or **Company systems**.
- Open a project card to see **Problem**, **Solution**, and **Tools**. Use **Previous** and **Next project** to browse inside the dialog. Escape or the close button closes it.
- In the transmittal demo, click **Mark as Arrived**, then **Confirm receipt**. Use **Reset demo** to start again.
- Click a skill to highlight linked projects, or click one of the stack chips in the hero to jump to that skill.
- Use the **Doomsday on/off** button on the portrait card to switch between the armored Doom portrait with the ember effect and your original photo. The suit and mask fly in together in 3D with a green trail and green rim glow, then land with a flash and a shockwave ring. A green glow and green sparks stay in the portrait and around the card while the effect is on. Both lift off when you turn the effect off. On desktop, move your mouse over the card to tilt it and move the warm light.
- Expand a role in **Experience**.
- Toggle light and dark mode. The choice is saved in the browser.
- Submit the contact form to check inline validation and the email endpoint.
