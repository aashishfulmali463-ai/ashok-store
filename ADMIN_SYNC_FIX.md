# Admin → Main Website Sync Fix

This build makes the admin panel send all admin changes to the main store API:
https://spboypanel.shop/api/auth

Use the same `ADMIN_TOKEN` environment variable on the Netlify site that hosts the main store/backend.

If the admin panel is deployed as a separate static site, keep it pointed at the main site's API. If you deploy admin.html inside the main site, it will still work.

Important: the main website and the admin panel must use the same backend data store. Do not create a second independent Netlify backend for the admin site.
