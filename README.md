 # EV Charging Station Network & Energy Analytics Platform

Integrated project for **FSD-1 (SC2036), DBMS (SC2110) and EDA & DV**.

- **Team:** [Team leader name, roll no.] · [Member 2] · [Member 3] · [Member 4]   (CSE, Semester 3, Batch [ ])
- **Live site:** https://YOUR-USERNAME.github.io/YOUR-REPO/
- **Screenshots:** add images of Home, Stations, Database and Analysis pages in `screenshots/`

## What is inside
| Folder / file | Purpose |
|---|---|
| `index.html`, `stations.html`, `database.html`, `analysis.html`, `team.html` | Website (HTML, CSS, JavaScript) |
| `css/style.css`, `js/main.js`, `js/data.js` | Shared styling, 6 JavaScript features, project data |
| `assets/` | ER diagram and 6 analysis charts |
| `database/schema.sql`, `data.sql`, `queries.sql` | MySQL 8 schema, 2,000+ rows of data, 7 queries |
| `eda/EV_Charging_EDA.ipynb`, `ev_charging_raw.csv`, `ev_charging_clean.csv` | Python EDA |
| `notes/normalization.md` | FDs and 1NF to BCNF steps |

## Run it
- **Website:** open `index.html` (or `python -m http.server`).
- **Database:** `mysql -u root -p < database/schema.sql` then `mysql -u root -p < database/data.sql` then `queries.sql`.
- **Notebook:** open in Jupyter or Google Colab with the CSV beside it.

## Deploy on GitHub Pages
Repo > Settings > Pages > Deploy from a branch > `main` / `(root)` > Save. Wait a minute, then copy the URL here.

## Before you submit (checklist)
1. Replace every `[placeholder]` (names, roll numbers, batch, who built what) in `index.html`, `team.html`, this README and the notebook.
2. **Each member commits their own work from their own account over several days** (FSD marks commit history and penalises one bulk upload).
3. Take screenshots of every page. FSD PDF: title, team details, GitHub link, live link, screenshots, who built which page. File name `TeamLeaderRollNo_ProjectTitle.pdf`. Missing repo link or screenshots = 0.
4. Every member should be able to explain all pages, queries and charts in the viva.

## Note on the data
The dataset is synthetic (seeded random generation modelled on charging-session records), not a real public download.
