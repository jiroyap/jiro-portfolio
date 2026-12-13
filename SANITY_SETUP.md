# Sanity Studio setup

The Studio manages your profile, social/contact links, CV PDF, homepage text, About copy and portrait, focus tags, projects, project images, and certifications.

1. The project is configured for project ID `p992xmv3` and the `production` dataset. The included `.env` files already contain these values.
2. In `studio`, run `npm run dev` and sign in with your Sanity account if prompted.
3. Create one **Portfolio Content** document using the **Portfolio Content** template. It pre-fills your current copy, projects, certifications, and links. Upload the portrait, project images, and CV again in the Studio, then click **Publish**. Until it is published, the site keeps its existing content as a safe fallback.
4. In Sanity Manage > API > CORS Origins, add `http://127.0.0.1:5173` for development and your deployed website domain.
5. Run the website with `npm run dev`. Published changes in Sanity will load automatically after a refresh.
