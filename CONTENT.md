# Daniel Obioha’s portfolio

The homepage has five sections. Visitors can browse all ten case studies or filter them by discipline. The [design review](#design-review) and [repository index](#repository-index) document the source material.

```mermaid
flowchart TD
    A["Portfolio homepage"] --> B["What I Would Bring to Your Organization"]
    B --> C["About Me"]
    C --> D["Core Competencies"]
    D --> E["Selected Projects"]
    E --> F["Project Management"]
    E --> G["Data Analysis"]
    E --> H["Data Engineering"]
    E --> I["Machine Learning"]
    F --> J["Read a case study"]
    G --> J
    H --> J
    I --> J
    J --> K["Open source or dashboard"]
    J --> L["Contacts"]
    E --> L
    L --> M["LinkedIn or GitHub"]
```

## What I Would Bring to Your Organization

I’m Daniel Obioha. I help teams plan projects and use data to decide what to do next. I can check spending against a project budget, find the busiest shift for a restaurant or test how well a model works for different customer groups.

[Explore selected projects](#selected-projects) · [My experience](#about-me)

## About Me

I studied project management and have worked on construction schedules and clinical research reports. When a team brings me a question, I start by understanding the decision they face. Then I check the records, analyse the patterns and explain what the evidence supports.

**Education** · [BSc in Project Management, September 2025](https://github.com/Devinz-craft/Devinz-craft-Portfolio#education)

**[Work history](https://github.com/Devinz-craft/Devinz-craft-Portfolio#work-experienece)**

| Listed date | Role | Work |
| --- | --- | --- |
| October 2024 | Project Management Intern, FAAN | Tracked expenses against purchase orders, updated construction schedules and reported on budgets and progress. |
| October 2023 | Business Development Specialist, Axon Clinical Research · Remote | Analysed product usage with SQL and built Tableau reports for clinical study operations. |
| December 2022 | Website Editor, German Academic & Logistic Services · Contract | Maintained the website, updated content and created graphics. |

## Core Competencies

| Discipline | What I do | Tools and methods |
| --- | --- | --- |
| Project Management | Define requirements, update schedules and track costs | Project plans, purchase orders, progress reports |
| Data Analysis | Compare sales, customer behaviour and operations | SQL, Excel, Power BI, Tableau, R, Plotly, Matplotlib |
| Data Engineering | Combine sources, standardise fields and prepare reporting tables | MySQL, Python, pandas, staging tables, SQL views |
| Machine Learning | Test classifiers and explore customer segments | scikit-learn, NumPy, random forests, clustering |

I use Jupyter Notebook and RStudio to explore datasets and document my work.

## Selected Projects

The ten examples below cover project work, reporting and modelling. The figures describe the data or prototype outputs in each source.

### Project Management

#### [FAAN construction planning](https://github.com/Devinz-craft/Devinz-craft-Portfolio#work-experienece)

**Internship work sample** · How can a construction team keep spending and schedules in view? At the Federal Airports Authority of Nigeria, I checked expenses against purchase orders, helped update schedules and prepared reports on progress, budgets and labour use.

#### [Holiday gift sourcing](https://github.com/Devinz-craft/Developing-a-Black-Friday-Python-Scraper-for-a-Non-Profit-Charity-Organization)

**Requirements and prototype** · A charity needed gifts for children aged 5–12 within a $35 limit per item. I translated the budget into a price filter and built a [Python prototype](https://github.com/Devinz-craft/Developing-a-Black-Friday-Python-Scraper-for-a-Non-Profit-Charity-Organization/blob/main/Christmas%20Shopping%20List%20.ipynb) that listed 54 candidate products from Macy’s. The shortlist still needed review for age suitability and delivery dates.

### Data Analysis

#### [Pizza Hub](https://github.com/Devinz-craft/Pizza_Hub)

**When should the restaurant plan for its busiest shifts?** I used [SQL views](https://github.com/Devinz-craft/Pizza_Hub/blob/main/Sql_Query/Pizza%20Query.sql) to calculate order totals and built a Power BI dashboard. Fridays had the most orders. July was the busiest month, with 1,935 orders.

#### [Regional sales](https://github.com/Devinz-craft/-Regional_Sales_Analysis.)

**Which regions and product lines led sales?** I built an Excel dashboard to compare four regions over 2014–2017. The West led with about $3.6 million in sales. Technology generated the most revenue across all regions combined.

#### [Fashion House](https://github.com/Devinz-craft/Fashion_Sales_Dashbard)

**Where and when did sales peak?** I analysed sales of about 62,800 items across four stores in Excel. December was the strongest month, and Freeport led the stores in sales.

#### [Furniture](https://github.com/Devinz-craft/Furniture_Sales_Dashboard)

**Did selling more furniture increase profit?** My Excel dashboard shows an 11% rise in units sold alongside a 57% fall in profit year over year. It also compares shipping methods and delivery times across the US.

### Data Engineering

#### [Global layoffs](https://github.com/Devinz-craft/MYSQL_PROJECTS-)

**How can inconsistent records support monthly reporting?** I created staging tables in MySQL, [standardised dates and filled missing industry labels](https://github.com/Devinz-craft/MYSQL_PROJECTS-/blob/main/World_Layoff.sql/World%20Layoff%20Data%20Cleaning.sql) by matching companies. I then used [window functions](https://github.com/Devinz-craft/MYSQL_PROJECTS-/blob/main/World_Layoff.sql/World%20Layoff%20EDA.sql) to calculate cumulative monthly totals and rank companies by reported layoffs each year.

#### [WeRateDogs data preparation](https://github.com/Devinz-craft/Udacity-Investigating-WeRateDogs-Twitters-page-)

**How can three sources support one analysis?** I assessed, cleaned and combined three datasets into a single table for exploring retweet and favourite counts. I documented the preparation steps separately from the findings.

### Machine Learning

#### [Income classification](https://github.com/Devinz-craft/Income-Classifier)

**How well can a model distinguish two income groups?** I compared 24 random forest configurations using five-fold cross-validation. The selected model achieved 87% accuracy and a macro F1 score of 0.81 on [9,045 test records](https://github.com/Devinz-craft/Income-Classifier/blob/main/INCOME_CLASSIFIER%20.ipynb). It correctly identified 95% of the lower-income group and 63% of the higher-income group.

#### [Customer segmentation](https://github.com/Devinz-craft/K-Means---Hierarchical-Clustering-)

**Which credit card customers show similar spending and payment patterns?** I handled missing values, scaled the numerical features and compared hierarchical clustering with a four-group K-means model. I used two principal components to visualise the hierarchical groups.

## Contacts

Have a question about a project or an opportunity to discuss? [Connect with me on LinkedIn](https://www.linkedin.com/in/daniel-obioha-38a5a2232/) or [explore my GitHub](https://github.com/Devinz-craft).

---

## Design review

[Ahmed Ali’s portfolio](https://ahmed-ali-one.vercel.app/) offers light and night modes. Its light theme uses a 56 px grid on a cream background, teal-to-ochre gradients, Bricolage Grotesque headings and Instrument Sans body text. The navigation stays visible while scrolling.

| Reference feature | Daniel’s portfolio |
| --- | --- |
| Four-stage animation | An original sequence illustrates Daniel’s approach to data work. |
| Profile facts, timeline and skill badges | About Me includes Daniel’s education and work history. Core Competencies groups his skills by discipline. |
| Filter buttons, project pages and gallery zoom | **All** shows ten examples. The four discipline filters narrow the list. Each case study has a shareable link, and readers can enlarge dashboard images. |
| Introductory actions and contact panel | **My experience** takes visitors to Daniel’s work history. Contacts links to LinkedIn and GitHub. |

## Source notes for the site editor

Both contact links appear in Daniel’s [previous portfolio](https://github.com/Devinz-craft/Devinz-craft.github.io/blob/main/index.html). The following six original images are in `public/assets/`.

| Local file | Original on GitHub |
| --- | --- |
| `daniel-obioha.jpg` | [Daniel’s portrait](https://github.com/Devinz-craft/Devinz-craft-Portfolio/blob/main/assets/img/work%20photo.jfif) |
| `pizza-sales.png` | [Pizza Hub order trends and sales breakdown](https://github.com/Devinz-craft/Pizza_Hub/blob/main/Image/Pizza%20Sales%20Report.png) |
| `pizza-products.png` | [Pizza Hub product rankings](https://github.com/Devinz-craft/Pizza_Hub/blob/main/Image/Pizaa%20Sales%20Report%202%20.png) |
| `regional.png` | [Regional sales dashboard](https://github.com/Devinz-craft/-Regional_Sales_Analysis./blob/main/images/Regional%20Stores%20Dashboard.png) |
| `fashion.png` | [Fashion House dashboard](https://github.com/Devinz-craft/Fashion_Sales_Dashbard/blob/main/Image/Fashion%20Dashboard.png) |
| `furniture.png` | [Furniture sales and shipping dashboard](https://github.com/Devinz-craft/Furniture_Sales_Dashboard/blob/main/Dashboard/Furniture%20Store%20Sales%20Analysis.png) |

**Details to confirm before publishing**

- The older email link opens the visitor’s Gmail inbox. A direct email address, WhatsApp number and downloadable CV are still missing.
- The biography gives no institution for the degree. Work history lists one month per role without end dates or current employment status.
- The FAAN source describes internship duties. No standalone construction project file was identified. The gift notebook demonstrates price filtering and a candidate list. It does not establish purchases or deliveries.
- The furniture dashboard and README disagree on whether sales rose or fell by 8%. The regional sales sources also differ on the peak month. The case studies avoid both disputed figures.
- The layoffs README mentions five companies per year. The SQL query uses three ranks. The description refers to annual rankings without specifying a count.

## Repository index

[Browse the 28 public repositories](https://github.com/Devinz-craft?tab=repositories). **Bold links** identify the ten sources featured on the homepage. The remaining links offer additional work to explore. Entries with a title-only README describe the topic without claiming results.

### Project Management

- **[FAAN construction planning](https://github.com/Devinz-craft/Devinz-craft-Portfolio)** — Internship duties, including schedules, purchase orders and progress reporting. The same repository holds Daniel’s biography and education.
- **[Holiday gift sourcing](https://github.com/Devinz-craft/Developing-a-Black-Friday-Python-Scraper-for-a-Non-Profit-Charity-Organization)** — A charity procurement brief and Python prototype for shortlisting gifts within a $35 price limit.

### Data Analysis

- **[Pizza Hub](https://github.com/Devinz-craft/Pizza_Hub)** — SQL calculations and Power BI reporting on customer orders, product mix and busy periods.
- **[Regional sales](https://github.com/Devinz-craft/-Regional_Sales_Analysis.)** — Revenue, discounts and margin comparisons for four regions from 2014 to 2017.
- **[Fashion House](https://github.com/Devinz-craft/Fashion_Sales_Dashbard)** — Store and product performance, monthly sales and customer activity.
- **[Furniture sales](https://github.com/Devinz-craft/Furniture_Sales_Dashboard)** — Sales, profit, delivery times and shipping methods across the US.
- [US employment](https://github.com/Devinz-craft/Population_Survey_Dashboard) — State employment and unemployment trends from 2000 to 2022.
- [Ford GoBike](https://github.com/Devinz-craft/Udacity-Investigating-FordGoBike--System) — Bicycle rental demand analysis with a Jupyter slideshow and summary.
- [Retail sales](https://github.com/Devinz-craft/Retail_Sales_Analysis) — Python analysis of 2023 transactions by month, product category and customer demographics.
- [Bike customers](https://github.com/Devinz-craft/Bike_Sales_Customer_Dashboard) — Purchase patterns by age and commute.
- [Data professionals](https://github.com/Devinz-craft/Data_Professional_Survey) — A questionnaire on salaries and preferred programming languages.
- [Appointment attendance](https://github.com/Devinz-craft/Investigating-Show-No_show-data-set-) — Exploration of factors associated with missed appointments.
- [Student learning preferences](https://github.com/Devinz-craft/Upside-down-Project) — Preferred study methods and attitudes towards online learning.

### Data Engineering

- **[Global layoffs](https://github.com/Devinz-craft/MYSQL_PROJECTS-)** — MySQL staging tables, duplicate removal, standardised dates and cumulative monthly totals.
- **[WeRateDogs](https://github.com/Devinz-craft/Udacity-Investigating-WeRateDogs-Twitters-page-)** — Three datasets assessed, cleaned and combined for engagement analysis.
- [Data preprocessing](https://github.com/Devinz-craft/Data-Preprocessing-andVisualisation) — An exercise in preparing a dataset for analysis.

### Machine Learning

- **[Income classification](https://github.com/Devinz-craft/Income-Classifier)** — Random forest classification with cross-validation and separate performance measures for each income group.
- **[Customer segmentation](https://github.com/Devinz-craft/K-Means---Hierarchical-Clustering-)** — K-means and hierarchical clustering of credit card customers.
- [Titanic survival](https://github.com/Devinz-craft/Titanic_survival-.-logistic-regression) — A logistic regression exercise using passenger records.
- [House prediction](https://github.com/Devinz-craft/Regression_House.-prediction) — Regression exercise.
- [Decision trees and random forests](https://github.com/Devinz-craft/Decision-Tree-and-Random-Forest) — Tree-based modelling exercise.
- [Diabetes prediction](https://github.com/Devinz-craft/Diabetes_Prediction) — Prediction exercise.
- [Iris dataset](https://github.com/Devinz-craft/K-NN-Iris-data.csv) — K-nearest neighbours exercise.
- [Market basket analysis](https://github.com/Devinz-craft/Association_rule-Market_Basket_Analysis.ipynb) — Association rule exercise.

### Supporting repositories

- [Previous portfolio](https://github.com/Devinz-craft/Devinz-craft.github.io) — Earlier project descriptions and the public LinkedIn link.
- [Themer](https://github.com/Devinz-craft/themer) — A VS Code theme generator using GitHub Copilot.
- [WellaHealth School](https://github.com/Devinz-craft/WellaHealthSchool-lab2) — Lab 2 materials.
- [First C program](https://github.com/Devinz-craft/My-First-C-code) — Introductory C exercise.
