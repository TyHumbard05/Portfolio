# Ty Humbard · Portfolio

Static HTML, CSS, and JavaScript. The site has no build step or backend. Relative asset paths support GitHub Pages user sites and project sites.

## Run locally

From this folder, run:

    python -m http.server 8000 --bind 127.0.0.1

Open http://127.0.0.1:8000/ in a browser. Press Ctrl+C to stop the server. You can also open index.html directly.

## Update content

- Edit index.html for the introduction, experience, education, skills, contact, and featured projects. Each project has a self-contained article, accessible without JavaScript.
- Update each project figure with an approved screenshot or a clearly labeled visual. Save compressed images in assets, supply meaningful alt text and the actual image dimensions, add a figcaption, and use lazy loading for below-the-fold images. Example:

      <figure>
        <img src="./assets/formsense.webp" width="1280" height="720"
             alt="FormSense session summary with repetition and form results"
             loading="lazy" decoding="async">
      </figure>

- Update the descriptions and technology tags in each card. Only link repositories that readers can access. Add a second anchor in the project-links container when you have a live demo.
- Add your public email (a mailto link) and LinkedIn URL to the contact section when available. Add verified internship dates and any public details you want to include. Use screenshots clear of credentials and internal project information.
- Replace assets/ty-humbard-resume.pdf with your finished résumé at the same path and update both download labels in index.html. To edit the draft, update resume-draft.html, open it in a browser, and use Print → Save as PDF with browser headers and footers off. Delete the draft HTML from the publishing branch if you no longer need it.
- Edit the title, description, and Open Graph metadata in the head of index.html as needed. After deployment, you can add a canonical URL using the actual Pages address.

## Project visuals

- CircuitTrack uses the dashboard capture from the course project report. It shows fictional demonstration data. The screenshot opens at full size when selected.
- FormSense, ApplyAgent, and AI Lead Generation Agent use editorial diagrams of their documented workflows. FormSense shows the planned analysis pipeline.
- Linux Home Server uses a representative generated image. Replace it with a photo of your setup when available.

## Deploy to GitHub Pages

1. Create a public GitHub repository. Use TyHumbard05.github.io for a user site, or another name such as portfolio for a project site.
2. Push the portfolio files to the repository root on main. Keep the assets folder and the empty .nojekyll file.
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then click **Save**.
4. Once deployment succeeds, open the address shown in Pages settings. A user site uses https://tyhumbard05.github.io/. A project named portfolio uses https://tyhumbard05.github.io/portfolio/.
5. Check the deployed navigation, screenshots, contact links, and résumé download. Future pushes to main update the site.

[GitHub Pages publishing source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

