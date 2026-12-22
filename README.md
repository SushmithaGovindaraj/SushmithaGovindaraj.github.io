# Sushmitha Govindaraj – Portfolio

Live site: **https://sushmithagovindaraj.github.io/**

AI & Data Engineer (M.Sc. Automation & Robotics, TU Dortmund; working student at Wilo SE).
The site covers experience, projects with measured results, publications and certifications.

## Featured projects

| Project | What it shows |
|---|---|
| [Hybrid-RAG Research System](https://github.com/SushmithaGovindaraj/Hybrid-RAG-Multi-Paper-Research-System) | Vector + BM25 retrieval with rank fusion, FastAPI, streaming, evaluation and tests |
| [Industrial RAG Assistant](https://github.com/SushmithaGovindaraj/industrial-rag-assistant) | Document QA with citations, Streamlit, Docker, retrieval evaluation |
| [Sonar-based SLAM (Master's thesis)](https://github.com/SushmithaGovindaraj/Extended-Sonar-based-SLAM-for-GNSS-free-Localization-of-Autonomous-Vessels) | GNSS-free localization with IMU, DVL and sonar in ROS2 |

## Tech

Static site: HTML, CSS and a small vanilla JavaScript file (EN / DE switch, scroll reveal, active navigation).
No frameworks or build step; fonts from Google Fonts (Newsreader, IBM Plex). Hosted on GitHub Pages.
The page opens in English; `?lang=de` opens it in German.

```
index.html   page content (English)
i18n-de.js   German text for the language switch
styles.css   styles
script.js    language switch, scroll reveal, header and navigation state
assets/      images, CV, reports and certificates
```

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Contact

- Email: [sushmitharaj2000@gmail.com](mailto:sushmitharaj2000@gmail.com)
- LinkedIn: [sushmitha-govindaraj-40534a196](https://linkedin.com/in/sushmitha-govindaraj-40534a196)
- GitHub: [@SushmithaGovindaraj](https://github.com/SushmithaGovindaraj)

## Earlier design

The previous dark, terminal-style design is kept at [`/dark/`](https://sushmithagovindaraj.github.io/dark/). It shares the `assets/` folder (CV, certificates, photo) with the main site and is marked `noindex`, so search engines only list the main page.
