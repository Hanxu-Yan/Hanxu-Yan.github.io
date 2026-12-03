# Hanxu Yan — Academic Homepage

English academic homepage at https://hanxu-yan.github.io.

The layout, navigation, publication filters, responsive menu, and section styles are adapted directly from [Chujie Gao's source repository](https://github.com/Flossiee/Flossiee.github.io/tree/ceea158c3e75294db72c6eae2cfaf16af98419ef). Her personal biography, publications, and experience are not included.

## Local development

Use Node.js 22.

```bash
npm ci
npm run dev
```

To preview the static files deployed to GitHub Pages:

```bash
npm run build
npm start
```

The preview listens at http://127.0.0.1:3000. Set `PORT=3002` if the port is occupied.

## Edit content

- `src/resources/content.tsx`: name, avatar, email, profile links, and metadata.
- `src/resources/academic.ts`: biography, research interests, publications, education, news, internships, awards, and academic service.
- `public/images/hanxu-photo.jpg`: profile photograph supplied by Hanxu Yan.
- `public/images/hanxu-avatar.jpg`: original GitHub cat avatar, used to create `public/icon.png` for the browser favicon.
- `src/resources/reference/`: CSS adapted from the reference repository.
- `src/resources/custom.css`: semantic HTML, local font, and accessibility adjustments.
- `src/components/Publications.tsx`: publication rendering and All / Selected filtering.
- `src/components/Header.tsx`: navigation and animated mobile menu.

News, Internship, Awards, and Academic Service appear only when their corresponding arrays contain entries; navigation buttons appear with them. More links to Academic Service, matching the reference.

A publication tagged `Selected` appears under both All and Selected. Clicking Selected again resets the filter to All, matching the reference. The list is ordered by arXiv submission date, newest first. ResQ uses its v2 submission date (December 2, 2026). IQuest-Coder-V1 is labeled Tech Report and has an empty author array at Hanxu Yan's request; empty author arrays omit the author row. There is no contact callout, separate Contact section, or expandable publication summary.

Author links and contribution markers are optional. Do not assign contribution roles or publication venues without confirming them. The education dates, majors, and research internships were supplied by Hanxu Yan. Internship roles and collaborators follow Hanxu Yan's instructions; collaborator names link to their official homepages. Additional details, such as awards, project descriptions, and a CV, remain omitted until confirmed.

## GitHub Pages

In **Settings → Pages → Build and deployment**, choose **GitHub Actions**.

The workflow at `.github/workflows/deploy.yml` builds with Node.js 22 and deploys `out/` on pushes to `main`. It can also be started manually from Actions. The site uses static export and local fonts and images.

For a custom domain, set `NEXT_PUBLIC_SITE_URL` before building and configure the domain in GitHub Pages. The default canonical URL is `https://hanxu-yan.github.io`.
