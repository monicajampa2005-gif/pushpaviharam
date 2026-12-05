# Pushpa Viharam: security scan and conversion notes (5 Dec 2026)

## What was scanned
- 54,433 files from pushpaviharam.slim.zip (WordPress 7.0.6, Astra theme, 32 plugins)
- Database dump prath_wp800430.sql (151 tables)

## Result: no malware found
- WordPress core: every file matches the official WordPress 7.0.6 release. The one changed file, wp-admin/includes/update-core.php, comes from an unfinished update to 7.1.2.
- Plugins and themes: no webshells, backdoors or obfuscated code. The long encoded strings found are icons and payment validation strings that belong to the plugins.
- Uploads: no PHP scripts hidden among the images. The only PHP files are the standard empty "silence is golden" index files.
- .htaccess and wp-config.php: no injected redirects or code.
- Database: no injected scripts in posts, pages or settings. There is one administrator account (prath). The other 4 accounts are customers. The two active Code Snippets are the site's own subscription checkout rules.

## Junk and risk items (not carried into the new site)
- About 560 MB of old UpdraftPlus backups inside wp-content/updraft (these were left out of the slim zip)
- A half-finished WordPress 7.1.2 update in wp-content/upgrade
- Two broken "images" that are really saved HTML pages: uploads/2026/07/logo@2x-free-img-1.png and logo1@2x-free-img-1.png
- error_log files: 121 entries are bots requesting xmlrpc.php, which was already removed
- wp-config.php stores database, Redis and secret keys. If the WordPress site stays online, change these passwords, because they are now in several zip copies.

## The new static site
- Plain HTML, CSS and a small JavaScript file. No PHP, database or plugins, so there is nothing on the server for attackers to break into.
- Orders, plan sign-ups and the contact form open WhatsApp (+91 8074494631) with a pre-filled message, because a static site has no checkout or server to receive forms.
- To put it online, upload the contents of this folder to any web host (Hostinger, Netlify, GitHub Pages, cPanel public_html, and so on).
