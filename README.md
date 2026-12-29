# Sakshi SD — Personal Portfolio Website

A responsive, dark-themed personal portfolio website built with **HTML5**, **CSS3**, and **vanilla JavaScript** for **Sakshi SD**, a final-year BE Information Science and Engineering student at **Jnanavikas Institute of Technology, Bidadi, Bengaluru**.

## Sections & Content

- **Home**: Hero intro, BE ISE (2023–2027) badge, resume download CTA, LinkedIn link, editable GitHub placeholder, and editable photo frame.
- **About Me**: Academic summary (CGPA 8.2), technical focus, career objective, and languages known (English, Kannada, Hindi).
- **Technical Skills**: Programming Languages (Python, C, C++, Java, JavaScript, Assembly Language), Domains & Full-Stack Web (MERN Stack, MongoDB, Express.js, React.js, Node.js, MySQL, HTML & CSS), Tools & Focus Areas (VS Code, Data Visualization, Machine Learning, Database Management), and Soft Skills.
- **Education & Certifications**: B.E. ISE (2023–2027, CGPA 8.2), PUC (81%), SSLC (85%), plus Certifications & Workshops (Career Development Workshop — Skill Intern, Computer Science Project Expo, SQL for Data Science).
- **Projects** (with filter tabs & details modal):
  - *AI-Based Pre-Threat Detection for Women Safety*
  - *Aqua Fin Emporium*
  - *TestifyX [MERN]*
  - *Student Registration Website*
- **Resume**: Resume summary card with direct PDF download ([assets/Sakshi_SD_Resume.pdf](assets/Sakshi_SD_Resume.pdf)) and full formatted resume page ([resume.html](resume.html)).
- **Contact**: Email (`sakshidinesh07@gmail.com`) with one-click copy, Phone (`+91 7676073521`), Location (`Karnataka, India`), LinkedIn link, editable GitHub placeholder, and validated contact form.

## Remaining Editable Placeholders

Search for `EDITABLE` in `index.html` if you want to customize:
1. **Profile Photo**: Save your photo as `assets/images/profile.jpg` and update the `<img src="...">` path in `index.html`.
2. **GitHub Profile & Project Repo/Live Demo Links**: Replace `your-github-username` links with your published GitHub URLs, and uncomment the `Optional Live Demo` link blocks on any project card once deployed.
3. **Contact Form Endpoint**: Replace `YOUR_FORMSPREE_ENDPOINT` in `<form action="...">` with a [Formspree](https://formspree.io/) or Web3Forms endpoint to receive live submissions from GitHub Pages.
4. **Original Word PDF (Optional)**: If you prefer to serve your exact original `.pdf` file directly, overwrite `assets/Sakshi_SD_Resume.pdf` with that file.

---

## Running Locally

1. **Direct Open**: Double-click `index.html` in File Explorer.
2. **Local HTTP Server**:
   ```powershell
   cd "c:\Users\SAKSHI\OneDrive\Desktop\MY portfolio"
   python -m http.server 8000
   ```
   Open `http://localhost:8000` in your browser.

---

## Deploying on GitHub Pages

1. Create a **Public** repository on [GitHub](https://github.com/) named `your-username.github.io` (or `portfolio`).
2. Upload all project files (`index.html`, `resume.html`, `README.md`, and the `css/`, `js/`, `assets/` folders) to the `main` branch.
3. Go to **Settings -> Pages**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
4. Wait 1–2 minutes and refresh **Settings -> Pages** to view your live URL.
