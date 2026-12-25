Sales Capital website pages

See them:    double-click "Sales Capital home page.html" in the folder above, the other pages open from it
             (keep it next to the "Home page" folder, the pictures and videos come from there)
Change them: double-click "Edit the website.cmd" in the folder above (steps in "How to edit the website.txt")
             the words are saved in content/*.json, the pictures and videos in src/assets
             the boxes on the editing screen are listed in public/admin/config.js
             finished service pages: PAGES_READY in src/config.js
Rebuild:     npm run preview-file

Our work:    three pages, src/pages/work (wall of posts, television, flipbooks)
             content/work-posts.json, work-video.json, work-animation.json
             videos.mjs makes every video small and takes its still picture and flipbook pages by itself.
             The heavy originals are moved to original-videos. The website does not need that folder.

Header of the social media page: src/components/SocialHero.astro (the week and what is said each day)
Change from page to page: src/scripts/leave.js
Copy for the private link: share/site (both pages together), made by "npm run preview-file"
