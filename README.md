# Roushan Kumar — portfolio

React, Vite, Tailwind CSS, Framer Motion, React Three Fiber, Lucide.
React Router is not used: this is a single page with section anchors.

## Run it
Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build into dist/
    npm run preview    # serve that build locally

## Fill in your details
| What | Where |
|---|---|
| Name, intro, photo, resume, email, LinkedIn, GitHub | src/data/profile.js |
| About text (drafts — edit them) | src/data/about.js |
| Skills: remove or add logos by id | src/data/skills.js |
| Logo for each technology (name, colour, icon) | src/data/logos.js |
| Lok Sabha chatbot and other projects | src/data/projects.js |
| Education, experience, achievements | src/data/journey.js |

Logos: brand logos come from react-icons (Simple Icons). To add a technology, add a line in src/data/logos.js and its id in src/data/skills.js.
No logo in the library? Save the official SVG in public/logos/ and set `src: '/logos/name.svg'` on that entry.

Resume: public/resume.pdf is already linked to the Download resume button (replace the file to update it).

Photo: save as public/profile.jpg (portrait, about 800x1000), set `photo: '/profile.jpg'`.

## Contact form
- With `VITE_CONTACT_ENDPOINT` in `.env` (e.g. a Formspree URL): messages are posted there.
- Otherwise, if `email` is set: the visitor's email app opens with a draft.
- Otherwise: the form says nothing was sent.

## Deploying
Deploy `dist/` to Vercel or Netlify. For GitHub Pages project sites, set `base` in vite.config.js
and prefix the photo and resume paths with it.
