# Ammar Altanany

Static portfolio. Open public/index.html locally. No build step or secrets required.

For Cloudflare Pages connect main, select no framework, leave the build command blank and set the output directory to public. For Workers static assets use npx wrangler deploy from the repository root after authentication. Only public is served.

To update the CV install ReportLab and run python cv.py from the repository root. Keep the generated PDF committed.
