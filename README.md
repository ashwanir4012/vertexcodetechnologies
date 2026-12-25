# VertexCode Technologies

Open `public/index.html` locally or run `python -m http.server 8000 --directory public` from this folder, then visit `http://localhost:8000`.

- `public/index.html` contains the U.S.-focused B2B company website.
- `public/assets/css/site.css` contains the responsive design system and interface artwork.
- `public/assets/js/site.js` controls the mobile menu, consultation email link and current year.
- `public/_headers` contains hosting rules for compatible static hosts.
- The bundled photography is sourced from Unsplash and stored locally for reliable loading.

## Before launch

Set `businessEmail` in `site.js` to a verified public inbox. Test the address and consultation link with an email client. Visitors send requests manually; confirm times by email. There is no calendar integration, form storage or backend.

Review the India location, US market copy, services and demo descriptions before publishing. Deploy only public over HTTPS. Verify response headers on the live page. If your provider ignores _headers, configure the same headers in its dashboard or server. The local preview does not apply these headers. Never put passwords or private keys in public.
