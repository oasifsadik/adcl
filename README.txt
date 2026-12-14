ADCL website - complete build (Dec 2026)
=======================================
Upload everything in this folder to the web root of www.ardent-bd.com (public_html).
Open index.html to test locally via any web server (the gallery loads products.json, so double-clicking the file will not show it).

Pages: index, about, businesses, epc, export-import, contact, 404
Assets: assets/css (style.css, motion.css) - assets/js (main.js, gallery.js, motion.js)
        assets/data/products.json (145 products: 94 leather, 27 seafood, 24 home textile)
        assets/downloads (3 catalogue PDFs) - assets/images

Adding products later: put the image in assets/images/products/ and add an entry to assets/data/products.json
  {"n":"Product name","s":"assets/images/products/file.webp","w":width,"h":height}

Before going live
 1. .htaccess forces HTTPS + www. Remove that block if Cloudflare/CyberPanel already does it.
 2. Enable compression: CyberPanel > OpenLiteSpeed WebAdmin (7080) > Server Configuration > Tuning.
 3. Verify legal status / licensed activities (not published), supplier-photo permission,
    leadership text and Project 04 status.
 4. Home Textile photos are AI-generated and very small (about 177 px). Replace with supplier photos when available.
 5. Project numbers are 02 / 03 / 04 as in the brief.
