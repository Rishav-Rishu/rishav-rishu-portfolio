# Personal Portfolio (Full-Stack)

A portfolio site that loads projects from a database through its own API, and stores contact-form messages.

**Stack:** HTML/CSS/JavaScript · Node.js + Express · MongoDB (Mongoose)

## Run locally
1. Install Node 18+ and have a MongoDB instance (local or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster).
2. `npm install`
3. Copy `.env.example` to `.env` and fill in `MONGODB_URI` and `ADMIN_KEY`.
4. `npm run seed` loads sample projects (edit `scripts/seed.js` first).
5. `npm start`, then open http://localhost:3000

## API
| Method | Route | Notes |
|---|---|---|
| GET | `/api/projects` | List projects |
| POST | `/api/projects` | Add a project (header `x-admin-key`) |
| DELETE | `/api/projects/:id` | Remove a project (header `x-admin-key`) |
| POST | `/api/contact` | Save a contact message |

## Deploy (Render, free tier)
Netlify hosts static files only, so use a host that runs Node. Heroku no longer has a free tier.
1. Create a MongoDB Atlas cluster and copy its connection string.
2. On [render.com](https://render.com), create a **Web Service** from this GitHub repo.
3. Build command `npm install`, start command `npm start`.
4. Add environment variables `MONGODB_URI` and `ADMIN_KEY`.
5. Deploy, then run the seed once locally against the Atlas URI.

## Customize
Replace "Your Name", the GitHub/LinkedIn links in `public/index.html`, and the sample projects in `scripts/seed.js`.
