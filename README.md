# StayVista

StayVista is a full-stack accommodation listing and booking-style web application built with **Node.js, Express, MongoDB, EJS, and Bootstrap**. Users can browse accommodation listings, create an account, sign in, add listings with images, edit or delete their own listings, and post reviews.

> **Project status:** This repository currently implements listing management, authentication, image uploads, and reviews. A complete reservation/payment workflow is not present in the inspected source code.

## Features

- Browse all available accommodation listings.
- View an individual listing with its image, description, price per night, location, country, and owner.
- Register, log in, and log out using Passport Local.
- Create listings with image uploads stored through Cloudinary.
- Edit and delete listings (owner-only actions).
- Add reviews with a 1–5 star rating and a comment.
- Delete reviews (review-author check is applied by the route middleware).
- Flash messages for success and error feedback.
- EJS templates rendered with `ejs-mate` layouts.

## Tech Stack

| Area             | Technologies                                      |
| ---------------- | ------------------------------------------------- |
| Backend          | Node.js, Express                                  |
| Database         | MongoDB, Mongoose                                 |
| Views            | EJS, ejs-mate                                     |
| Authentication   | Passport, passport-local, passport-local-mongoose |
| Image storage    | Cloudinary, Multer, multer-storage-cloudinary     |
| Validation       | Joi                                               |
| Frontend styling | Bootstrap, custom CSS                             |
| Other middleware | express-session, connect-flash, method-override   |

## Project Structure

```text
StayVista/
├── app.js
├── cloudConfig.js
├── controllers/
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── init/
│   ├── data.js
│   └── index.js
├── models/
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── public/
│   ├── css/
│   ├── js/
│   └── home.jpg
├── routes/
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── utils/
├── views/
│   ├── includes/
│   ├── layouts/
│   ├── listings/
│   └── users/
├── middlewere.js
├── schema.js
├── package.json
└── .gitignore
```

## Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (included with Node.js)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community), running locally, or update the database connection to use MongoDB Atlas.
- A [Cloudinary](https://cloudinary.com/) account for listing image uploads.

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/Awdhesh-Sahani/StayVista.git
   cd StayVista
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root. Add your own Cloudinary credentials:

   ```env
   CLOUD_NAME=your_cloudinary_cloud_name
   CLOUD_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   ```

   Do not commit `.env` or paste real credentials into this README. The current Cloudinary configuration reads these three variables.

4. Start MongoDB locally. The current application code connects to:

   ```text
   mongodb://127.0.0.1:27017/StayVista
   ```

   If you use MongoDB Atlas, update the MongoDB connection in `app.js` (and `init/index.js` if you use the seed script) to use your Atlas connection string. Store the URI in an environment variable rather than hardcoding it.

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the application:

   ```text
   http://localhost:8080
   ```

## Cloudinary Image Uploads

The Cloudinary configuration is in `cloudConfig.js`. Uploaded listing images are stored in the Cloudinary folder:

```text
StayVista_Development
```

The listing creation form uses `multipart/form-data`, and the upload middleware handles the `listing[image]` file field.

## Main Application Routes

| Method     | Route                             | Purpose                                                  |
| ---------- | --------------------------------- | -------------------------------------------------------- |
| GET        | `/`                               | Root page                                                |
| GET        | `/listings`                       | Show all listings                                        |
| GET        | `/listings/new`                   | Show the new-listing form (login required)               |
| POST       | `/listings`                       | Create a listing (login required)                        |
| GET        | `/listings/:id`                   | Show one listing                                         |
| GET        | `/listings/:id/edit`              | Show edit form (login and owner required)                |
| PUT        | `/listings/:id`                   | Update a listing (login and owner required)              |
| DELETE     | `/listings/:id`                   | Delete a listing (login and owner required)              |
| POST       | `/listings/:id/reviews`           | Add a review (login required)                            |
| DELETE     | `/listings/:id/reviews/:reviewId` | Delete a review (login and review-author check required) |
| GET / POST | `/signup`                         | Registration page and account creation                   |
| GET / POST | `/login`                          | Login page and authentication                            |
| GET        | `/logout`                         | Log out                                                  |

## Validation and Access Control

- Joi schemas validate listing and review request data.
- Authentication middleware protects actions that require a signed-in user.
- Owner middleware protects listing edit and delete routes.
- Review-author middleware protects review deletion.
- Listing deletion also removes its associated reviews through a Mongoose middleware hook.

## Development Commands

```bash
npm run dev   # Start the app with nodemon
npm run seed  # Run the listing seed script (uses the local MongoDB URI in init/index.js)
```

## Security Notes Before Deployment

- Never commit `.env`, API keys, database credentials, or session secrets.
- If a secret was pushed to GitHub, **rotate/revoke it at the provider first**. Removing it from the latest file or commit does not invalidate an exposed credential.
- The current `app.js` contains a hardcoded session secret and a local MongoDB URI. Move both into environment variables before deploying.
- The `/registerUser` demo endpoint in `app.js` creates a demo account with a hardcoded password. Remove or disable this route before deploying publicly.
- Configure secure session cookies and HTTPS settings for production.
- Keep `.env` in `.gitignore`; commit only a placeholder such as `.env.example` with no real values.

## Author

**Awdhesh Sahani**

GitHub: [Awdhesh-Sahani](https://github.com/Awdhesh-Sahani)

Repository: [StayVista](https://github.com/Awdhesh-Sahani/StayVista)
