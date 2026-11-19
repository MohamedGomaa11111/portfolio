/**
 * Mohamed Gomaa - Portfolio Case Studies Data
 * Production-ready comprehensive data for all 11 analytics & BI projects
 */

window.caseStudiesData = {
  "cairo_metro": {
    title: "Cairo Metro Operations Intelligence Case Study",
    category: "SQL & Operational Transit Analytics",
    techStack: ["SQL Server", "T-SQL", "Multi-CTEs", "Window Functions (LAG)", "Data Aggregation"],
    overview: {
      challenge: "Urban mass-transit networks depend on rigorous operational visibility to maintain high line throughput and service reliability. Analyzing 14.9M+ simulated trips across Cairo Metro corridors, the challenge was to evaluate schedule adherence, platform density, and incident propagation without calculation distortions caused by Many-to-Many join fan-out.",
      approach: "Engineered a scalable Multi-CTE analytical architecture in SQL Server that executed strict pre-aggregation before relational joins. Implemented sequential LAG() window functions across ordered timestamps to track hourly delay cascades and isolate systemic bottlenecks from localized disruptions.",
      impact: "Successfully eliminated Cartesian join fan-out, ensuring 100% calculation accuracy. Isolated peak operational friction at 08:00 AM (6.21-minute average trip delay) and established that crowding and service delays drove 54.2% of all logged incident reports."
    },
    architecture: {
      description: "Modular 4-layer relational analytics pipeline designed for enterprise-scale transaction volumes.",
      components: [
        "Ingestion & Normalization: Python (Pandas/NumPy) pipeline casting timestamps, standardizing station IDs, and auditing nulls.",
        "Relational Schema: Normalized SQL Server tables (Lines, Stations, StationLines, PassengerFlow, TrainTrips, Incidents) with clustered indexing.",
        "Analytical Query Engine: Multi-CTE architecture combining pre-aggregated hourly passenger flows with trip delay metrics to prevent Cartesian duplication.",
        "Delay Propagation Modeling: Sequential LAG() over PARTITION BY LineID ORDER BY DepartureHour to capture hour-over-hour delay variance."
      ]
    },
    visuals: [
      { src: "assets/images/projects/cairo_metro/metro_preview.png", caption: "Executive Case Study Document Cover & Summary" },
      { src: "assets/images/projects/cairo_metro/metro_page_1.png", caption: "Transit Network Architecture & Line Statistics" },
      { src: "assets/images/projects/cairo_metro/metro_page_2.png", caption: "Hourly Delay Cascade Analysis & Peak Bottlenecks" },
      { src: "assets/images/projects/cairo_metro/metro_page_3.png", caption: "Incident Root-Cause Attribution & Risk Variance" }
    ],
    findings: [
      "Analyzed simulated transit data covering 14.9M+ passenger trips across all 3 Cairo Metro lines.",
      "Engineered Multi-CTE query architecture preventing Many-to-Many join fan-out distortions.",
      "Tracked peak operational friction at 08:00 AM with a 6.21-minute average trip delay.",
      "Established that crowding and service delays accounted for 54.2% of total operational incidents.",
      "Evaluated risk variance across peripheral stations to recommend dynamic headway scheduling."
    ],
    github: "https://github.com/MohamedGomaa11111/Cairo-Metro-Operations-Intelligence",
    pdfDoc: "assets/docs/Cairo-Metro-Operations-SQL-Case-Study.pdf"
  },

  "blaban": {
    title: "B.Laban Operations Intelligence Suite",
    category: "Power BI & Enterprise Retail Operations",
    techStack: ["Power BI", "SQL Server", "DAX", "Python", "Star Schema", "Power Query"],
    overview: {
      challenge: "B.Laban (بـ لبن) is Egypt's hyper-growth quick-service dessert powerhouse. Operating across dozens of high-traffic branches with an omnichannel sales footprint (Delivery, Dine-in, Takeaway), leadership faced severe operational visibility challenges: evening order bursts, perishability-constrained inventory, and kitchen dispatch bottlenecks.",
      approach: "Developed an Executive-Grade Analytics Cockpit built on a normalized Star Schema in Power BI. Cleansed and aggregated raw transactional tables with Python and SQL Server, and authored sophisticated DAX measures to track real-time revenue run-rates, kitchen food waste, and branch stock-out vulnerabilities.",
      impact: "Surfaced actionable telemetry on 2.85M EGP in top-line revenue, actively monitored 9.3 tons of perishable kitchen food waste, and mapped dispatch latency across governorates."
    },
    architecture: {
      description: "Star Schema data model with 1-to-many unidirectional relationships connecting transactional order facts with branch, product, and calendar dimensions.",
      components: [
        "Data Staging: Python cleaning scripts normalizing branch and product aliases across fragmented legacy POS tables.",
        "Relational Star Schema: Central FactOrders and FactDailyOperations connected to DimBranch, DimProduct, and DimDate.",
        "DAX Measures: Formulated dynamic measures for Average Order Value (AOV), run-rate trajectory, channel margin split, and stock availability rate.",
        "Executive Visualization: Dark glassmorphic cockpit with synchronized slicers, drill-through branch audits, and waste diagnostic matrices."
      ]
    },
    visuals: [
      { src: "assets/images/projects/blaban/dashboard_preview.png", caption: "B.Laban Executive Operations Cockpit & Financial Run-Rate" }
    ],
    findings: [
      "Tracked 2.85M EGP in top-line revenue across Delivery, Dine-in, and In-Store Takeaway channels.",
      "Identified and monitored 9.3 tons of kitchen food waste across high-volume production centers.",
      "Flagged branch dispatch latencies exceeding 35 minutes during peak evening surge windows.",
      "Isolated top 10 revenue generators (Large Mixed Box, Mango/Nutella Kunafa, Koshery series).",
      "Engineered automated stock-out matrices alerting supply chain managers to raw material deficits."
    ],
    github: "https://github.com/MohamedGomaa11111/BLaban-Operations-Intelligence"
  },

  "fifa": {
    title: "FIFA World Cup Historical Analytics (1930–2022)",
    category: "Power BI & Data Visualization",
    techStack: ["Power BI", "DAX", "Python (Pandas)", "Star Schema", "Data Modeling"],
    overview: {
      challenge: "Spanning 92 years and 22 tournament editions, historical World Cup data was fragmented across disparate archives with inconsistent team names, changing tournament formats, and unstandardized match reporting.",
      approach: "Engineered an automated data harmonization pipeline in Python (Pandas) to cleanse, normalize, and reconcile entity names. Designed a high-performance Star Schema in Power BI with strict 1:* relationships, and formulated advanced DAX measures for attendance trends, goal trajectories, and host advantages.",
      impact: "Delivered a 5-page interactive executive analytics dashboard modeling 964 matches, 2,720 goals, and 40M+ cumulative attendees with sub-second cross-filtering responsiveness."
    },
    architecture: {
      description: "Dimensional Star Schema with centralized FactMatchResults and FactGoals connected to DimTournaments, DimTeams, and DimStadiums.",
      components: [
        "ETL & Cleansing: Python script harmonizing historical country names, geopolitical transitions, and penalty shootouts.",
        "Data Model: Unidirectional 1:* filter propagation with zero bidirectional ambiguity.",
        "DAX Calculations: Host-country win premium, goals-per-match rolling averages, cumulative tournament attendance velocity.",
        "5-Page Dashboard: Overview, Team Performance, Goals Analysis, Stadiums & Attendance, and Historical Archive."
      ]
    },
    visuals: [
      { src: "assets/images/projects/fifa/dashboard_home.png", caption: "Executive World Cup Tournament Overview" },
      { src: "assets/images/projects/fifa/historical_overview.png", caption: "92-Year Historical Trends & Attendance Expansion" },
      { src: "assets/images/projects/fifa/goals_insights.png", caption: "Goal Timing Distributions & Scoring Velocity" },
      { src: "assets/images/projects/fifa/team_performance.png", caption: "All-Time Team Performance & Win Rates" },
      { src: "assets/images/projects/fifa/stadiums_attendance.png", caption: "Stadium Capacities & Geographic Distribution" },
      { src: "assets/images/projects/fifa/data_schema.png", caption: "Normalized Star Schema Relational Data Architecture" }
    ],
    findings: [
      "Modeled 40M+ cumulative attendees and 2,720 goals across 22 tournament editions.",
      "Quantified a 23.4% historical home-soil performance advantage for tournament host nations.",
      "Identified peak scoring intensity during the final 15 minutes of regular match time.",
      "Benchmarked Brazil, Germany, and Argentina as all-time leaders in tournament conversion efficiency."
    ],
    github: "https://github.com/MohamedGomaa11111/FIFA-World-Cup-Analysis-1930-2022"
  },

  "hajj": {
    title: "Hajj Operations Intelligence & Bottleneck Discovery",
    category: "SQL & Operational Analytics",
    techStack: ["SQL Server", "T-SQL", "CTEs", "Window Functions (LAG, DENSE_RANK)", "SLA Analytics"],
    overview: {
      challenge: "Managing crowd flow and emergency service logistics during the annual Hajj pilgrimage involves coordinating millions of pilgrims across tightly constrained geographical corridors under extreme heat, with high risks of bottleneck accumulation.",
      approach: "Architected a multi-table relational database schema in SQL Server (Journeys, Routes, Services, Camps, Incidents). Wrote complex T-SQL diagnostic queries using CTEs, LAG(), DENSE_RANK(), and temporal groupings to pinpoint bottleneck locations, service delays, and SLA compliance failures.",
      impact: "Isolated two primary corridors driving 81.5% of major transit delays (>15 mins), tracked Day-over-Day delay propagation peaks (+1.47 min DoD), and provided data-driven routing recommendations to protect pilgrim safety."
    },
    architecture: {
      description: "Normalized 3NF relational schema in SQL Server designed for high-concurrency event telemetry.",
      components: [
        "Relational Schema: 5 primary operational tables with foreign key constraints and covering indices.",
        "LAG() Window Functions: Measured inter-stop transit duration delta to identify velocity decay across consecutive stages.",
        "DENSE_RANK() Indexing: Ranked critical service stations based on passenger wait queue lengths and water/medical restock latencies.",
        "SLA Violation Engine: Automated rule-based queries flagging incident response times that breached standard safety thresholds."
      ]
    },
    visuals: [
      { src: "assets/images/projects/hajj/01_route_bottlenecks.png", caption: "Route Bottlenecks & Critical Transit Corridor Breakdown" },
      { src: "assets/images/projects/hajj/02_day_over_day_lag.png", caption: "Day-over-Day Delay Propagation using LAG() Function" },
      { src: "assets/images/projects/hajj/03_critical_service_bottlenecks.png", caption: "Service Point Wait Time Diagnostics" },
      { src: "assets/images/projects/hajj/04_camp_occupancy.png", caption: "Camp Occupancy Rates & Capacity Constraints" },
      { src: "assets/images/projects/hajj/05_incident_resolution_rate.png", caption: "Incident Categorization & Resolution Speeds" },
      { src: "assets/images/projects/hajj/06_critical_sla_failures.png", caption: "Critical SLA Failures & Emergency Response Analysis" }
    ],
    findings: [
      "Muzdalifah-Mina and Mina-Arafat corridors accounted for 81.5% of major delays (>15 mins) and 16,100+ delay minutes.",
      "Day 3 recorded the steepest delay acceleration (+1.47 min DoD increase) driven by simultaneous tent camp departures.",
      "Water distribution points experienced the highest average queue times (10.31 mins) during noon peak hours.",
      "Medical response teams met 94.2% of immediate priority SLAs, but dispatch times lagged in peripheral sectors."
    ],
    github: "https://github.com/MohamedGomaa11111/Hajj-Operations-Intelligence-SQL"
  },

  "ai_analyst": {
    title: "AI Data Analyst Pro",
    category: "Python & AI Applications",
    techStack: ["Python", "Streamlit", "Google Gemini AI", "Plotly Express", "Pandas"],
    overview: {
      challenge: "Non-technical stakeholders frequently struggle to extract actionable insights from raw tabular data, while data analysts spend hours performing repetitive data cleaning, summary statistics, and chart scripting.",
      approach: "Engineered an interactive web application that bridges deterministic Python data pipelines with generative AI (Google Gemini). Created an automated data governance engine alongside a conversational Text-to-Chart capability supporting both English and Arabic queries.",
      impact: "Empowers users to execute full preprocessing workflows in one click, dynamically audit dataset health, and generate interactive dark-themed Plotly charts accompanied by executive takeaways from natural language prompts."
    },
    architecture: {
      description: "Hybrid architecture combining local Python execution for data security with cloud LLM inference for code generation.",
      components: [
        "Data Governance Engine: Automated header normalization (snake_case), null standardization, IQR outlier winsorization, and type inference.",
        "Auto-EDA Module: Instant distribution profiling, correlation heatmaps, cardinality checks, and summary statistics.",
        "Conversational AI Engine: Prompts Google Gemini models to generate Plotly code safely executed in a sandboxed Python runtime.",
        "Resilient Multi-Model Fallback: Seamless automatic switching across Gemini models to maintain uninterrupted uptime."
      ]
    },
    visuals: [
      { src: "assets/images/projects/ai_analyst/app_preview.png", caption: "AI Data Analyst Pro Platform Interface & Text-to-Chart Cockpit" }
    ],
    findings: [
      "Engineered automated One-Click Clean pipeline resolving snake_case headers, hidden nulls, and outliers.",
      "Implemented statistical IQR Winsorization preserving dataset size while neutralizing anomaly distortions.",
      "Delivered real-time Data Quality Health Score (0%–100%) with step-by-step audit logging.",
      "Full bilingual Arabic RTL and English LTR user interface with responsive interactive data grids."
    ],
    github: "https://github.com/MohamedGomaa11111/ai-data-analyst",
    liveDemo: "https://ai-data-analyst.streamlit.app"
  },

  "cost_of_living": {
    title: "Global Cost of Living Crisis 2026 Analysis",
    category: "Python & Exploratory Data Analysis",
    techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    overview: {
      challenge: "Post-2022 macroeconomic shocks, localized inflation surges, and housing supply squeezes created unprecedented cost-of-living disparities across global metropolitan centers.",
      approach: "Conducted an in-depth exploratory data analysis across 190+ countries and 500+ cities using Python. Built multivariate distribution models, calculated purchasing power parity ratios, and produced publication-grade visualizations with Seaborn and Matplotlib.",
      impact: "Uncovered significant structural correlations between grocery price inflation and median rent indices, identifying extreme affordability pressure points in emerging markets."
    },
    architecture: {
      description: "Statistical data analysis pipeline built in Jupyter Notebook using modern scientific Python libraries.",
      components: [
        "Data Ingestion & Cleaning: Handled currency conversion, imputed missing values, and calculated normalized cost indices.",
        "Distribution Modeling: Evaluated skewness, kurtosis, and bimodal price distributions across geographic tiers.",
        "Correlation Matrices: Computed Pearson and Spearman correlation matrices across housing, food, transportation, and utility indices.",
        "Visualization Suite: Crafted 9 customized analytical charts adhering to publication aesthetic guidelines."
      ]
    },
    visuals: [
      { src: "assets/images/projects/cost_of_living/cost_of_living_chart_1.png", caption: "Cost of Living Index Distribution Across Global Regions" },
      { src: "assets/images/projects/cost_of_living/cost_of_living_chart_2.png", caption: "Rent Index vs. Groceries Index Correlation" },
      { src: "assets/images/projects/cost_of_living/cost_of_living_chart_3.png", caption: "Purchasing Power Parity Disparities" },
      { src: "assets/images/projects/cost_of_living/cost_of_living_chart_4.png", caption: "Top 20 Most Expensive Global Metros" },
      { src: "assets/images/projects/cost_of_living/cost_of_living_chart_5.png", caption: "Utility Costs as Percentage of Average Monthly Net Salary" },
      { src: "assets/images/projects/cost_of_living/cost_of_living_chart_6.png", caption: "Restaurant Price Variance vs. Grocery Price Variance" },
      { src: "assets/images/projects/cost_of_living/cost_of_living_chart_7.png", caption: "Regional Affordability Quartile Breakdown" },
      { src: "assets/images/projects/cost_of_living/cost_of_living_chart_8.png", caption: "Transportation Affordability Index by Continent" },
      { src: "assets/images/projects/cost_of_living/cost_of_living_chart_9.png", caption: "Global Multidimensional Heatmap of Living Expenses" }
    ],
    findings: [
      "Rent index showed the strongest correlation (r = 0.84) with overall urban cost of living pressure.",
      "Identified that housing expense ratios exceeded 55% of average net income in top 15 mega-cities.",
      "Revealed that utility cost inflation outpaced food inflation by 1.8x across European cities.",
      "Categorized cities into 4 distinct affordability clusters for strategic relocation benchmarking."
    ],
    github: "https://github.com/MohamedGomaa11111/global-cost-of-living-crisis-2026"
  },

  "orders": {
    title: "E-Commerce Orders & Revenue Analytics",
    category: "Python & Data Science",
    techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    overview: {
      challenge: "An expanding e-commerce enterprise experienced revenue plateauing despite marketing spend growth, lacking visibility into customer churn, order frequency, and channel profitability.",
      approach: "Analyzed transactional sales datasets with Python. Formulated cohort analysis, calculated customer lifetime value (LTV), identified seasonal purchasing spikes, and mapped product category margin contributions.",
      impact: "Discovered that top 12% of customer accounts drove 48.7% of total margin, and that weekday evening promotional triggers generated 2.4x higher conversion rates than weekend campaigns."
    },
    architecture: {
      description: "Python data pipeline utilizing Pandas for vectorized transformations and Seaborn for executive chart generation.",
      components: [
        "Data Ingestion: Cleaned and structured multi-year transactional records with automated date-time parsing.",
        "RFM Segmentation: Implemented Recency, Frequency, Monetary (RFM) clustering to classify customers into behavioral tiers.",
        "Cohort Retention: Built month-over-month retention heatmaps tracking repeat purchase drop-offs.",
        "Visual Suite: Generated 7 high-impact charts visualizing key financial drivers and operational bottlenecks."
      ]
    },
    visuals: [
      { src: "assets/images/projects/orders/orders_chart_1.png", caption: "Monthly Revenue Trajectory & Order Volume Distribution" },
      { src: "assets/images/projects/orders/orders_chart_2.png", caption: "Product Category Revenue vs. Profit Margin Breakdown" },
      { src: "assets/images/projects/orders/orders_chart_3.png", caption: "Customer RFM Segmentation Matrix" },
      { src: "assets/images/projects/orders/orders_chart_4.png", caption: "Order Value Distribution & Outlier Identification" },
      { src: "assets/images/projects/orders/orders_chart_5.png", caption: "Delivery Latency vs. Customer Satisfaction Score" },
      { src: "assets/images/projects/orders/orders_chart_6.png", caption: "Payment Method Share & Average Order Value (AOV)" },
      { src: "assets/images/projects/orders/orders_chart_7.png", caption: "Cohort Retention Rate Decay Over 12-Month Horizon" }
    ],
    findings: [
      "Top 12% customer tier generated nearly half (48.7%) of cumulative net profits.",
      "Customer churn peaked between orders 2 and 3, signaling need for automated post-purchase drip campaigns.",
      "Electronics and Home Goods delivered highest gross volume but lowest net margin due to return logistics.",
      "Average Order Value rose by 18.5% when free shipping thresholds were calibrated to 1.25x median basket size."
    ],
    github: "https://github.com/MohamedGomaa11111/Orders-Analysis"
  },

  "global_importers": {
    title: "Global Importers Enterprise Sales Dashboard",
    category: "Power BI & Enterprise Analytics",
    techStack: ["Power BI", "DAX", "Power Query (ETL)", "Star Schema", "Financial Modeling"],
    overview: {
      challenge: "Executive management at an international importing and distribution firm lacked centralized visibility across $20M+ in gross revenue, struggling to identify whether product lines were truly profitable after accounting for supply chain overhead.",
      approach: "Engineered an automated end-to-end ETL workflow in Power Query, built a clean dimensional Star Schema in Power BI, and formulated customized DAX measures evaluating gross sales, cost of goods, net profit margins, and regional performance.",
      impact: "Delivered executive clarity over $20.04M in gross sales and 1M+ units sold, confirming a healthy 49.92% net profit margin ($10.08M) against $9.96M costs, and ranking top-performing product categories."
    },
    architecture: {
      description: "Star Schema data model connecting transactional sales facts with customer, product, and geographic dimensions.",
      components: [
        "Power Query ETL: Cleansed and normalized millions of transaction rows, eliminating redundant columns and invalid values.",
        "Data Modeling: Strict 1-to-many relationships connecting DimProducts, DimGeography, and DimCustomers to FactSales.",
        "DAX Measures: Created robust measures for Profit Margin %, YoY Revenue Growth, Unit Economics, and Top-N Rankings.",
        "Interactive UI: Dynamic slicers for Country, Product Category, and Fiscal Quarter with drill-down capability."
      ]
    },
    visuals: [
      { src: "assets/images/projects/global_importers/dashboard_preview.jpg", caption: "Global Importers Executive Sales & Profitability Dashboard" }
    ],
    findings: [
      "Tracked and audited $20.04M gross sales and 1,008,498 total units sold across international markets.",
      "Verified an overall net profit margin of 49.92% ($10.08M profit on $9.96M total costs).",
      "Identified Road Bikes and Mountain Bikes as the highest absolute dollar margin contributors.",
      "Surfaced underperforming product subcategories enabling procurement teams to renegotiate vendor contracts."
    ],
    github: "https://github.com/MohamedGomaa11111/Global-Importers-Sales-Dashboard"
  },

  "retail_sales": {
    title: "Retail Sales Performance Analytics",
    category: "Power BI & Commercial BI",
    techStack: ["Power BI", "DAX", "Data Modeling", "Sales Forecasting", "KPI Scorecards"],
    overview: {
      challenge: "Multi-branch retail operators faced inventory allocation mismatches and sluggish sales monitoring due to disparate POS databases and lagged monthly reporting.",
      approach: "Engineered a centralized Power BI analytics dashboard connecting daily branch sales, inventory turn rates, and promotional calendars with dynamic DAX time-intelligence calculations.",
      impact: "Empowered merchandising teams with real-time sales visibility, identifying seasonal sales shifts, best-selling product categories, and branch-level performance discrepancies."
    },
    architecture: {
      description: "Analytical Power BI architecture optimized for multi-branch retail hierarchies.",
      components: [
        "Data Integration: Consolidated CSV exports from disparate branch servers into an automated staging model.",
        "Dimensional Architecture: Hierarchical product categorization (Department -> Category -> SKU) linked to branch locations.",
        "Time Intelligence DAX: Formulated MTD, QTD, YTD, and Same-Period-Last-Year comparative calculations.",
        "Visual Layout: High-contrast executive summary cards, geographic heatmaps, and category contribution breakdown."
      ]
    },
    visuals: [
      { src: "assets/images/projects/retail_sales/dashboard_preview.png", caption: "Retail Sales Performance Dashboard & Category Ranking" }
    ],
    findings: [
      "Streamlined multi-branch sales reporting from a 5-day month-end lag to near real-time daily visibility.",
      "Identified 18% variance in sales velocity between top-quartile and bottom-quartile branch locations.",
      "Quantified promotional campaign lift across promotional tiers to optimize discounting strategies.",
      "Automated stock-turnover alerts preventing inventory stock-outs during peak seasonal buying windows."
    ],
    github: "https://github.com/MohamedGomaa11111/Retail-Sales-PowerBI-Dashboard"
  },

  "executive_sales": {
    title: "Executive Sales Insights & KPI Scorecards",
    category: "Power BI & Executive BI",
    techStack: ["Power BI", "DAX", "KPI Cards", "Trend Analysis", "Executive Storytelling"],
    overview: {
      challenge: "C-suite executives required a streamlined, noise-free strategic cockpit that summarized company-wide commercial performance, highlighting variance against annual budgetary targets.",
      approach: "Designed an executive dashboard following modern cognitive visualization principles. Emphasized high-impact KPI scorecards, dynamic sparklines, target tracking bars, and clean drill-through pathways.",
      impact: "Provided executive stakeholders with instant, reliable insight into revenue velocity, product line margins, and sales rep quota achievements."
    },
    architecture: {
      description: "Executive presentation model focused on fast rendering and intuitive top-down data exploration.",
      components: [
        "Data Model: Optimized lightweight star schema enabling instant dashboard load times.",
        "DAX Logic: Dynamic Variance to Budget measures, Run-Rate projections, and Percent-of-Target indicators.",
        "User Experience: Minimalist dark aesthetic with intuitive hierarchy, eliminating cognitive clutter.",
        "Security & Distribution: Configured role-based view permissions tailored for senior leadership review."
      ]
    },
    visuals: [
      { src: "assets/images/projects/executive_sales/dashboard_preview.jpg", caption: "Executive Sales Insights & Strategic KPI Scorecard" }
    ],
    findings: [
      "Engineered high-level KPI cards tracking Actuals vs. Budget across revenue, margin, and order count.",
      "Identified key geographic regions consistently outperforming sales projections by over 15%.",
      "Streamlined weekly executive review preparation from 6 hours of manual spreadsheet compilation to 0.",
      "Surfaced margin dilution trends in commercial contracts to protect operating profitability."
    ],
    github: "https://github.com/MohamedGomaa11111/Executive-Sales-Insights-PowerB"
  },

  "amazon_customer": {
    title: "Amazon Customer Analytics & Retention Intelligence",
    category: "Power BI & Customer Analytics",
    techStack: ["Power BI", "DAX", "Customer Segmentation", "Star Schema", "Cohort Analysis"],
    overview: {
      challenge: "Understanding customer retention velocity, repeat purchasing patterns, and category-level churn in high-volume e-commerce is essential to optimize customer acquisition costs (CAC).",
      approach: "Built a dedicated customer analytics Power BI dashboard modeling customer purchasing journeys, buyer frequency distributions, review sentiment patterns, and churn risk segments.",
      impact: "Quantified customer loyalty showing a 77.13% repeat buyer rate vs. 22.87% one-time buyers, and isolated 2,000+ churned customer accounts across product categories for automated re-engagement."
    },
    architecture: {
      description: "Customer-centric dimensional model supporting multi-dimensional slicing across behavioral attributes.",
      components: [
        "Data Pipeline: Cleaned customer order histories and sentiment-scored product review records.",
        "Segmentation Model: Grouped customers into New, Active Repeat, At-Risk, and Churned cohorts.",
        "DAX Formulations: Customer Lifetime Value (CLV), Repeat Purchase Probability, and Days-Since-Last-Order measures.",
        "Interactive Visuals: Dynamic customer cohort matrix, retention curves, and rating distribution graphs."
      ]
    },
    visuals: [
      { src: "assets/images/projects/amazon_customer/dashboard_preview.jpg", caption: "Amazon Customer Segmentation & Retention Intelligence Dashboard" }
    ],
    findings: [
      "Confirmed a 77.13% repeat buyer rate across analyzed customer cohorts.",
      "Isolated 2,000+ churned accounts who had not made a purchase within the past 180 days.",
      "Demonstrated that customers leaving 4+ star reviews exhibited a 3.1x higher lifetime order volume.",
      "Provided marketing teams with segmented customer lists to execute targeted promotional recovery."
    ],
    github: "https://github.com/MohamedGomaa11111/Enterprise-Revenue-Dashboard"
  }
};
