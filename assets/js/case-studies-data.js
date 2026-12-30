/**
 * Mohamed Gomaa — Centralized Project Dataset (Single Source of Truth)
 * 14 Verified Projects: 2 Flagship Aviation Platforms + Egypt Telecom + 11 Core Repositories
 */

(function (global) {
  'use strict';

  const FILTER_CATEGORIES = [
    { id: 'all', labelEn: 'All Projects', labelAr: 'الكل' },
    { id: 'aviation', labelEn: 'Aviation', labelAr: 'الطيران' },
    { id: 'powerbi', labelEn: 'Power BI', labelAr: 'Power BI' },
    { id: 'sql', labelEn: 'SQL Server', labelAr: 'SQL Server' },
    { id: 'python', labelEn: 'Python & ML', labelAr: 'Python & ML' },
    { id: 'ai', labelEn: 'AI & Apps', labelAr: 'الذكاء الاصطناعي' }
  ];

  const PROJECTS_DATA = [
    {
      id: 'aviation_pricing',
      index: '01',
      featured: true,
      spotlight: true,
      title: 'Aviation Revenue & Pricing Intelligence',
      titleAr: 'منصة ذكاء إيرادات وتسعير الطيران',
      subtitle: 'Q3 2026 U.S. BTS DB1C · 38.9M Tickets · ML Fair-Fare Uplift Engine',
      categoryLabel: 'Aviation · BI · ML',
      categoryLabelAr: 'طيران · ذكاء أعمال · تعلّم آلي',
      categories: ['aviation', 'powerbi', 'sql', 'python'],
      year: '2026',
      scaleLabel: '$15.59B Revenue · 38.9M Tickets',
      thumbnail: 'assets/images/optimized/av_rev_02_exec.webp',
      thumbnailAlt: 'Aviation Revenue & Pricing Intelligence Executive Overview Power BI Dashboard',
      thumbnailAspect: 'wide',
      kpis: [
        { value: '$15.59B', label: 'Q3 Revenue' },
        { value: '38.9M', label: 'Tickets Audited' },
        { value: '$278.3M', label: 'ML Uplift Found' }
      ],
      objective: 'Uncover airline revenue concentration, booking-window price elasticity, hub network economics, and systematically underpriced Route × Airline markets across 38.9M raw BTS DB1C filings.',
      objectiveAr: 'تحليل تركز إيرادات شركات الطيران ومرونة التسعير حسب وقت الحجز واكتشاف المسارات المسعّرة بأقل من قيمتها العادلة عبر 38.9 مليون تذكرة.',
      approach: 'Built a chunked PyArrow/Pandas ETL (500K-row batches), SQL Server Star Schema warehouse, leak-free HistGradientBoostingRegressor fair-fare model (R² = 0.8731), and 6-page PBIP/TMDL Power BI suite with 39 DAX measures.',
      approachAr: 'بناء مسار ETL عبر PyArrow ومستودع Star Schema في SQL Server ونموذج تعلم آلي HGBR بدقة R² = 0.8731 ولوحة Power BI من 6 صفحات و39 مقياس DAX.',
      achievement: 'Quantified $15.59B revenue across 9,444 routes & 670 airports, +27.0% close-in fare premium, and $278.34M actionable uplift across 2,068 underpriced Route × Airline pairs.',
      achievementAr: 'تدقيق إيرادات بقيمة 15.59 مليار دولار عبر 9,444 مسار و670 مطاراً، وكشف فرص زيادة إيرادات بقيمة 278.34 مليون دولار عبر 2,068 زوج مسار/شركة.',
      techStack: ['Power BI', 'PBIP / TMDL', 'SQL Server', 'Python', 'PyArrow', 'Scikit-Learn'],
      github: 'https://github.com/MohamedGomaa11111',
      githubLabel: 'GitHub Profile',
      architecture: {
        description: 'End-to-end commercial aviation intelligence platform connecting 288-column BTS DB1C Parquet filings to SQL Server, ML scoring, and 6-page Power BI PBIP/TMDL delivery.',
        components: [
          'Batch ETL (PyArrow & Pandas): Streams 3 monthly Parquet files in 500K-row chunks into 38,900,547 clean ticket records (0 negative BaseFare rows).',
          'SQL Server Star Schema (Aviation_Pricing_DW): Dim_Airlines (69), Dim_Airports (670/670 geocoded), Dim_Routes (9,444), Dim_Month linked to Fact_Tickets_Summary.',
          'ML Pricing Pipeline: Leak-free TargetEncoder + HistGradientBoostingRegressor (80/20 holdout: R² = 0.8731, MAE = $48.00, RMSE = $74.43) identifying $278.34M uplift.',
          '6-Page Power BI Cockpit (PBIP/TMDL): 59 visuals, 39 DAX measures, inactive USERELATIONSHIP role-playing on Dest_Apt, and custom HTML5/SVG cover visuals.'
        ]
      },
      visuals: [
        { src: 'assets/images/optimized/av_rev_01_home.webp', caption: 'Page 01 — Executive Aviation Cover ($15.6B Revenue, 38.9M Passengers, 9,444 Routes, 665 Origins)' },
        { src: 'assets/images/optimized/av_rev_02_exec.webp', caption: 'Page 02 — Executive Overview (Delta $3.75B Lead, July Peak $5.76B, 80.53% Connecting Share)' },
        { src: 'assets/images/optimized/av_rev_03_pricing.webp', caption: 'Page 03 — Pricing & Booking Window (+27.0% 21AP Fare Premium, $469.56 Connecting vs $249.34 Direct)' },
        { src: 'assets/images/optimized/av_rev_04_route.webp', caption: 'Page 04 — Route & Airport Performance (LAX–JFK $70.9M, Role-Playing Hub Flows via USERELATIONSHIP)' },
        { src: 'assets/images/optimized/av_rev_05_geo.webp', caption: 'Page 05 — Geographic Network (670/670 Geocoded U.S. Airports, Azure Map & Top 15 Origin Hubs)' }
      ],
      findings: [
        'Total Q3 2026 Revenue reached $15.59B ($13.61B Base Fare, $1.97B Taxes) across 38,900,547 clean ticket records.',
        'Delta (DL) leads at $3.75B (24.1% share), ahead of AA ($3.53B) and UA ($3.08B); July peaks at $5.76B.',
        'Close-in bookings (0–21 days) carry a +$95.15 (+27.0%) fare premium driving 53.4% ($8.32B) of revenue.',
        'Connecting itineraries generate 80.53% ($12.6B) of total revenue from 68.7% of travelers.',
        'HGBR pricing model (R² = 0.8731) isolated $278.34M in uplift across 2,068 underpriced Route × Airline pairs.'
      ]
    },

    {
      id: 'aviation_safety',
      index: '02',
      featured: true,
      spotlight: true,
      title: 'Aviation Safety Command Center',
      titleAr: 'مركز قيادة سلامة وأعطال الطيران',
      subtitle: 'FAA Service Difficulty Reports (2019–2026) · Fleet Reliability & Failure Risk',
      categoryLabel: 'Aviation · Reliability · BI',
      categoryLabelAr: 'طيران · موثوقية الأساطيل · BI',
      categories: ['aviation', 'powerbi', 'sql', 'python'],
      year: '2026',
      scaleLabel: '496K Defects · 31K Critical',
      thumbnail: 'assets/images/optimized/av_safety_02_exec.webp',
      thumbnailAlt: 'Aviation Safety Command Center Power BI Dashboard — 496K Defects, 31K Critical Alerts',
      thumbnailAspect: 'wide',
      kpis: [
        { value: '496K', label: 'Defects Analyzed' },
        { value: '31K', label: 'Critical Alerts' },
        { value: '72.19%', label: 'Aging Fleet Share' }
      ],
      objective: 'Monitor aircraft component reliability, critical emergency risk across flight phases, manufacturer defect concentration, and FAA reporting lag from 8 years of SDR logs (2019–2026).',
      objectiveAr: 'مراقبة موثوقية مكونات الطائرات ومعدلات الطوارئ الحرجة عبر مراحل الطيران وتحليل زمن الإبلاغ من تقارير FAA على مدار 8 سنوات.',
      approach: 'Unified 8 annual FAA SDR CSV archives (2019–2026) via Python ETL into a conformed Star Schema (Fact_Defects, Dim_Aircraft, Dim_System, Dim_Date), ran T-SQL reliability diagnostics, and built a PBIP Power BI command center.',
      approachAr: 'توحيد 8 ملفات سنوية من تقارير FAA عبر Python داخل نموذج Star Schema وتحليل الموثوقية في SQL Server وبناء مركز قيادة تفاعلي في Power BI.',
      achievement: 'Audited 496K defects (6.23% emergency rate, 30.77-day avg reporting lag); exposed 76.53% takeoff critical risk, 72.19% aging fleet share, and SKIN (24.2K) / CORRODED as top failure drivers.',
      achievementAr: 'تدقيق 496 ألف عطل (معدل طوارئ 6.23% ومتوسط تأخير إبلاغ 30.77 يوماً) وكشف خطورة مرحلة الإقلاع (76.53%) وحصة الأسطول المتقادم (72.19%).',
      techStack: ['Power BI', 'PBIP / TMDL', 'SQL Server', 'Python', 'Star Schema', 'DAX'],
      github: 'https://github.com/MohamedGomaa11111',
      githubLabel: 'GitHub Profile',
      pdfDoc: 'assets/docs/Aviation-Safety-Command-Center-Report.pdf',
      architecture: {
        description: 'Aerospace reliability telemetry stack spanning 2019–2026 FAA Service Difficulty Reports (SDR) with conformed dimensional modeling.',
        components: [
          'Python ETL Notebooks: Schema harmonization & cleaning across SDR-2019 through SDR-2026 raw CSV datasets.',
          'Star Schema Model: Fact_Defects linked 1:* to Dim_Aircraft, Dim_System, Dim_Date, and dedicated Measures_Table.',
          'SQL Server Diagnostics: Flight-phase risk aggregation, fleet-age tier stress profiling, and reporting compliance lag queries.',
          'Aerospace Command Center (PBIP): Home Briefing, Executive Reliability Center, and Temporal/Component Deep-Dive pages.'
        ]
      },
      visuals: [
        { src: 'assets/images/optimized/av_safety_01_home.webp', caption: 'Page 01 — Aviation Safety Command Center Home Briefing (496K Defects, 31K Critical, 6.23% Rate)' },
        { src: 'assets/images/optimized/av_safety_02_exec.webp', caption: 'Page 02 — Flight Operations & Fleet Reliability (Takeoff Risk 76.53%, Aging Fleet 72.19%, Boeing 255K)' },
        { src: 'assets/images/optimized/av_safety_03_components.webp', caption: 'Page 03 — Temporal Trends & Component Deep-Dive (30.77d Lag, SKIN 24.2K, CORRODED, Condition Risk Matrix)' }
      ],
      findings: [
        '496K total FAA defect records spanning 2019–2026 with 31K critical emergencies (6.23% overall emergency rate).',
        'Takeoff (76.53%) and Climb (67.91%) drive the highest critical emergency severity across flight phases.',
        '72.19% of defects occur in aging fleets (30K+ flight hours); 76.62% are captured during ground inspection.',
        'Fuselage Structure (198K / 53.01% of top-5) leads affected systems, with SKIN (24.2K) as top failing component.',
        'FAULTED (35.12%) and FAILED (28.10%) conditions carry the steepest critical emergency conversion rates.'
      ]
    },

    {
      id: 'cairo_metro',
      index: '03',
      featured: true,
      title: 'Cairo Metro Operations Intelligence',
      titleAr: 'ذكاء عمليات مترو القاهرة',
      subtitle: 'Transit Network Topography & Delay Cascade Diagnostics',
      categoryLabel: 'SQL & Transit Analytics',
      categoryLabelAr: 'SQL وتحليل النقل',
      categories: ['sql', 'python'],
      year: '2026',
      scaleLabel: '14.9M+ Trips',
      thumbnail: 'assets/images/optimized/cairo_metro_preview.webp',
      thumbnailAlt: 'Cairo Metro Operations Intelligence Case Study — Top 5 Hubs SQL Execution Grid',
      thumbnailAspect: 'doc',
      kpis: [
        { value: '14.9M+', label: 'Trips Audited' },
        { value: '6.21m', label: '08:00 AM Avg Delay' },
        { value: '54.2%', label: 'Crowding/Delay Share' }
      ],
      objective: 'Evaluate schedule adherence, platform density, and incident propagation across 14.9M+ simulated trips on Cairo Metro corridors without aggregation distortions.',
      objectiveAr: 'تقييم الالتزام بالمواعيد وكثافة الأرصفة وانتشار الأعطال عبر أكثر من 14.9 مليون رحلة محاكاة دون أخطاء التكرار في الربط.',
      approach: 'Built a modular Multi-CTE T-SQL pipeline with strict pre-aggregation before relational joins, plus LAG() window functions to measure hour-over-hour delay cascades.',
      approachAr: 'تصميم بنية Multi-CTE في SQL Server للتجميع المسبق قبل الربط مع استخدام دوال LAG() لقياس تراكم التأخير ساعة بساعة.',
      achievement: 'Eliminated Many-to-Many join fan-out (100% deterministic metrics) and isolated the top 5 hubs handling 2.73M passengers (18.24% of network flow).',
      achievementAr: 'القضاء التام على أخطاء Cartesian fan-out وعزل أعلى 5 محطات تبادلية تستحوذ على 2.73 مليون راكب (18.24% من التدفق).',
      techStack: ['SQL Server', 'T-SQL', 'Multi-CTEs', 'LAG()', 'Python', 'Pandas'],
      github: 'https://github.com/MohamedGomaa11111/Cairo-Metro-Operations-Intelligence',
      pdfDoc: 'assets/docs/Cairo-Metro-Operations-SQL-Case-Study.pdf',
      architecture: {
        description: '4-layer relational analytics pipeline engineered to eliminate Many-to-Many join duplication at high transaction volumes.',
        components: [
          'Ingestion & Profiling: Python (Pandas/NumPy) pipeline casting timestamps, standardizing station keys, and validating nulls.',
          'Relational Schema: Normalized SQL Server entities (Lines, Stations, StationLines, PassengerFlow, TrainTrips, Incidents) with covering indices.',
          'Pre-Aggregated Multi-CTEs: Independent aggregation CTEs prior to joining flow volumes, trip durations, and incident logs.',
          'Cascade Windowing: LAG() partitioned by LineID ordered by OperationalHour to detect systemic delay acceleration.'
        ]
      },
      visuals: [
        { src: 'assets/images/optimized/cairo_metro_preview.webp', caption: 'Investigation 01 — Transit Hub Concentration & Passenger Density Topology (2.73M Top 5 Hubs)' },
        { src: 'assets/images/optimized/cairo_metro_page_2.webp', caption: 'Investigation 02 — Line Volume Distribution & Fleet Operational Load Analysis' },
        { src: 'assets/images/optimized/cairo_metro_page_3.webp', caption: 'Investigation 03 — Morning Rush Bottleneck & CTE Pre-Aggregation Architecture' },
        { src: 'assets/images/optimized/cairo_metro_page_4.webp', caption: 'Investigation 04 — Incident Root Cause Categorization & Fleet Reliability' }
      ],
      findings: [
        'Top 5 interchange hubs absorb 2.73M passengers (18.24% network share), led by Cairo University (667,410 / 4.46%) and Al-Shohadaa (658,870 / 4.40%).',
        'Pre-aggregated Multi-CTE architecture eliminated Cartesian fan-out across 14.9M+ passenger trip records.',
        'Peak commuter friction occurs at 08:00 AM with a 6.21-minute average trip delay.',
        'Crowding and service delays account for 54.2% of all logged operational incident reports.'
      ]
    },

    {
      id: 'blaban',
      index: '04',
      featured: true,
      title: 'B.Laban Operations Intelligence Suite',
      titleAr: 'منظومة ذكاء عمليات بـ لبن',
      subtitle: 'Multi-Branch Revenue, Waste & Stock-Out Cockpit',
      categoryLabel: 'Power BI & Retail Operations',
      categoryLabelAr: 'Power BI وعمليات التجزئة',
      categories: ['powerbi', 'sql', 'python'],
      year: '2026',
      scaleLabel: '2.85M EGP',
      thumbnail: 'assets/images/optimized/blaban_executive_real.webp',
      thumbnailAlt: 'B.Laban Executive Power BI Dashboard — 2.85M EGP Revenue, Waste & Out-of-Stock Matrix',
      thumbnailAspect: 'wide',
      kpis: [
        { value: '2.85M', label: 'EGP Total Sales' },
        { value: '9.3t', label: 'Waste Monitored' },
        { value: '82.1%', label: 'Stock Availability' }
      ],
      objective: 'Give multi-branch dessert QSR leadership unified visibility across revenue run-rates, omnichannel order mix, perishable waste, and stock-out vulnerabilities.',
      objectiveAr: 'توفير رؤية تنفيذية موحدة عبر فروع بـ لبن لمعدلات الإيرادات وتوزيع القنوات والهدر الغذائي ونقص المخزون.',
      approach: 'Consolidated legacy POS feeds with Python & SQL Server into a clean Power BI Star Schema with custom DAX KPIs, branch efficiency tables, and an out-of-stock heatmap matrix.',
      approachAr: 'دمج وتنظيف بيانات نقاط البيع عبر Python و SQL Server داخل نموذج Star Schema في Power BI مع مقاييس DAX ومصفوفة مخاطر المخزون.',
      achievement: 'Tracked 2.85M EGP across 19K orders (150.23 EGP AOV, 49K items), exposed 9,299.29 kg of waste and 41.8 min average delivery time across branches.',
      achievementAr: 'تتبع 2.85 مليون جنيه عبر 19 ألف طلب ومتوسط سلة 150.23 جنيه، ورصد 9,299 كجم هدر غذائي ومتوسط توصيل 41.8 دقيقة.',
      techStack: ['Power BI', 'DAX', 'SQL Server', 'Python', 'Star Schema', 'Power Query'],
      github: 'https://github.com/MohamedGomaa11111/BLaban-Operations-Intelligence',
      architecture: {
        description: 'Unidirectional Star Schema built for real-time executive filtering across Year, Branch, and Channel.',
        components: [
          'Data Staging: Python & SQL Server normalization harmonizing Arabic branch names and product SKUs.',
          'Star Schema Model: FactOrders and FactOperations linked 1:* to DimBranch, DimProduct, and DimDate.',
          'DAX KPI Layer: Total Sales (2.85M), Orders (19K), AOV (150.23 EGP), Items (49K), Stock Availability (82.1%).',
          'Operational Visuals: Authentic dark-themed Power BI cockpit pairing run-rate trend, channel donut, waste table, and conditional stock-out matrix.'
        ]
      },
      visuals: [
        { src: 'assets/images/optimized/blaban_executive_real.webp', caption: 'Authentic Power BI Desktop Capture — B.Laban Performance & Operations Executive Overview (2.85M EGP, 19K Orders, 82.1% Availability)' }
      ],
      findings: [
        'Tracked 2.85M EGP in total sales across 19K orders, 49K items sold, and 150.23 EGP average order value (Jan–Jun 2025).',
        'Monitored 9,299.29 kg of perishable food waste with 41.8 min average delivery time across branches.',
        'Flagged severe Kunafa out-of-stock risk hotspots (Smouha Alexandria: 13 occurrences; Sheikh Zayed: 8 occurrences).',
        'Top 3 products: Large Mixed Box (0.21M), Mango Kunafa (0.20M), and Nutella Kunafa (0.20M).'
      ]
    },

    {
      id: 'fifa',
      index: '05',
      featured: true,
      title: 'FIFA World Cup Historical Analytics',
      titleAr: 'تحليل كأس العالم التاريخي (1930–2022)',
      subtitle: '92 Years of Tournament Dominance, Goals & Star Schema Modeling',
      categoryLabel: 'Power BI & Data Modeling',
      categoryLabelAr: 'Power BI ونمذجة البيانات',
      categories: ['powerbi', 'python'],
      year: '2026',
      scaleLabel: '92 Years · 22 Editions',
      thumbnail: 'assets/images/optimized/fifa_dashboard_home.webp',
      thumbnailAlt: 'FIFA World Cup Historical Intelligence Power BI Executive Cover',
      thumbnailAspect: 'wide',
      kpis: [
        { value: '964', label: 'Matches Modeled' },
        { value: '2,720', label: 'Total Goals' },
        { value: '40M+', label: 'Attendees' }
      ],
      objective: 'Unify 92 years of fragmented World Cup archives (22 editions, shifting formats, renamed nations) into a fast, interactive multi-page analytical model.',
      objectiveAr: 'توحيد 92 عاماً من سجلات كأس العالم المتفرقة (22 نسخة وتغييرات مسميات الدول) في نموذج تحليلي تفاعلي سريع.',
      approach: 'Harmonized historical logs with Python (Pandas) before building a unidirectional Star Schema in Power BI with dedicated DAX measure tables across 5 report views.',
      approachAr: 'تنظيف البيانات التاريخية عبر Python (Pandas) ثم بناء نموذج Star Schema أحادي الاتجاه مع جداول مقاييس DAX عبر 5 صفحات.',
      achievement: 'Delivered a 5-page executive suite tracking 964 matches (73 extra time), 2,720 goals (2.82/match), 8 champion nations, and host-nation advantage boosts.',
      achievementAr: 'تقديم لوحة تنفيذية من 5 صفحات تغطي 964 مباراة و2,720 هدفاً (2.82 هدف/مباراة) و8 منتخبات بطلة وتحليل أفضلية الدولة المضيفة.',
      techStack: ['Power BI', 'DAX', 'Python', 'Pandas', 'Star Schema'],
      github: 'https://github.com/MohamedGomaa11111/FIFA-World-Cup-Analysis-1930-2022',
      architecture: {
        description: 'Multi-fact dimensional model designed around unidirectional 1:* filter propagation and a dedicated _MEASURES_TABLE.',
        components: [
          'Python Harmonization: Reconciled legacy country transitions, tournament phases, and extra-time/penalty flags.',
          'Star Schema: Dim_Tournaments, Dim_Teams, Dim_Players, Dim_Stadiums linked to Fact_Matches, Fact_Goals, and Fact_Team_Performance.',
          'DAX Library: Total Goals, Goals per Match, Win Rate %, Host Win Rate %, Host Advantage Boost %, and Penalty Share %.',
          '5-Page Navigation: Home, Historical Overview, Goals & Match Insights, Team Performance, and Stadiums & Attendance.'
        ]
      },
      visuals: [
        { src: 'assets/images/optimized/fifa_dashboard_home.webp', caption: 'Executive Cover — 22 Editions, 964 Matches, 2,720 Goals, 8 Champion Nations' },
        { src: 'assets/images/optimized/fifa_historical_overview.webp', caption: 'Team Performance & Host Advantage Matrix — Win Rate % vs. Host Boost %' },
        { src: 'assets/images/optimized/fifa_goals_insights.webp', caption: 'Goals & Match Insights — Scoring Distributions & Velocity' },
        { src: 'assets/images/optimized/fifa_team_performance.webp', caption: 'Historical Overview — Tournament Progression Across 9 Decades' },
        { src: 'assets/images/optimized/fifa_stadiums_attendance.webp', caption: 'Stadiums & Attendance — Venue Capacity & Geographic Footprint' },
        { src: 'assets/images/optimized/fifa_data_schema.webp', caption: 'Data Model & Star Schema Architecture Documentation' }
      ],
      findings: [
        'Modeled 22 tournament editions (1930–2022) covering 964 matches, 73 extra-time fixtures, and 2,720 goals (2.82 per match).',
        'Captured 40M+ cumulative stadium attendees and historical expansion milestones.',
        'Quantified host-nation win advantage across top contenders (Norway +16.83%, France +10.14%, Argentina +9.00%, Italy +7.56%).'
      ]
    },

    {
      id: 'hajj',
      index: '06',
      featured: true,
      title: 'Hajj Operations Intelligence',
      titleAr: 'ذكاء عمليات الحج واكتشاف الاختناقات',
      subtitle: 'Corridor Delay Attribution, DoD Lag & Emergency SLA Auditing',
      categoryLabel: 'SQL & Operational Analytics',
      categoryLabelAr: 'SQL وتحليل العمليات',
      categories: ['sql'],
      year: '2026',
      scaleLabel: '81.5% Delays Isolated',
      thumbnail: 'assets/images/optimized/hajj_01_route_bottlenecks.webp',
      thumbnailAlt: 'SQL Server SSMS Query Results — Hajj Route Bottlenecks & Major Delay Breakdown',
      thumbnailAspect: 'wide',
      kpis: [
        { value: '81.5%', label: 'Delays in 2 Corridors' },
        { value: '16,164', label: 'Top-2 Delay Minutes' },
        { value: '+1.47m', label: 'Day 3 DoD Spike' }
      ],
      objective: 'Diagnose pilgrimage transit bottlenecks, service-point wait spikes, camp occupancy pressure, and emergency SLA breaches across relational operational tables.',
      objectiveAr: 'تشخيص اختناقات ممرات تنقل الحجاج وفترات انتظار الخدمات وضغط المخيمات وتجاوزات اتفاقيات مستوى الخدمة (SLA).',
      approach: 'Designed a 3NF relational schema in SQL Server (Journeys, Routes, Services, Camps, Incidents) and authored diagnostic T-SQL queries with CTEs, LAG(), and DENSE_RANK().',
      approachAr: 'تصميم قاعدة بيانات علائقية 3NF في SQL Server وكتابة استعلامات تشخيصية باستخدام CTEs و LAG() و DENSE_RANK().',
      achievement: 'Isolated Muzdalifah-Mina (8,526 delay mins) and Mina-Arafat (7,638 delay mins) as driving 81.5% of major delays (>15 min) and pinpointed the Day 3 +1.47m DoD surge.',
      achievementAr: 'عزل مساري مزدلفة–منى ومنى–عرفات كمسببين لـ 81.5% من التأخيرات الكبرى (+15 دقيقة) بإجمالي 16,164 دقيقة تأخير.',
      techStack: ['SQL Server', 'SSMS', 'T-SQL', 'CTEs', 'LAG()', 'DENSE_RANK()'],
      github: 'https://github.com/MohamedGomaa11111/Hajj-Operations-Intelligence-SQL',
      architecture: {
        description: 'Normalized 3NF SQL Server schema engineered for event-level corridor, service, and SLA root-cause diagnostics.',
        components: [
          'Core Schema: 5 relational tables (Journeys, Routes, Services, Camps, Incidents) with foreign key integrity.',
          'Bottleneck Aggregation: Conditional SUM(CASE WHEN delay_minutes > 15 THEN 1 ELSE 0 END) isolating major delay clusters.',
          'Temporal Tracking: LAG() measuring Day-over-Day (DoD) delay acceleration across consecutive operational days.',
          'SLA & Ranking Engine: DENSE_RANK() prioritizing critical service stations and flagging SLA resolution breaches.'
        ]
      },
      visuals: [
        { src: 'assets/images/optimized/hajj_01_route_bottlenecks.webp', caption: 'SSMS Execution 01 — Route Bottlenecks & Major Delays (>15 min) Breakdown' },
        { src: 'assets/images/optimized/hajj_02_day_over_day_lag.webp', caption: 'SSMS Execution 02 — Day-over-Day Delay Propagation using LAG()' },
        { src: 'assets/images/optimized/hajj_03_critical_service_bottlenecks.webp', caption: 'SSMS Execution 03 — Critical Service Point Wait-Time Diagnostics' },
        { src: 'assets/images/optimized/hajj_04_camp_occupancy.webp', caption: 'SSMS Execution 04 — Camp Occupancy Rates & Capacity Constraints' },
        { src: 'assets/images/optimized/hajj_05_incident_resolution_rate.webp', caption: 'SSMS Execution 05 — Incident Resolution Rates by Category' },
        { src: 'assets/images/optimized/hajj_06_critical_sla_failures.webp', caption: 'SSMS Execution 06 — Critical Emergency SLA Failures Analysis' }
      ],
      findings: [
        'Muzdalifah-Mina (8,526 delay mins) and Mina-Arafat (7,638 delay mins) represent 81.5% of major delays (>15 min).',
        'Day 3 exhibited the steepest acceleration spike (+1.47 min DoD delay increase) during synchronized camp departures.'
      ]
    },

    {
      id: 'egypt_telecom',
      index: '07',
      featured: false,
      title: 'Egypt Telecommunications Sector (2002–2022)',
      titleAr: 'تحليل قطاع الاتصالات المصري (2002–2022)',
      subtitle: 'FX-Adjusted Time Series, Structural Breaks & 2023–2025 OLS Forecast',
      categoryLabel: 'Python & Macroeconomics',
      categoryLabelAr: 'Python والتحليل الاقتصادي',
      categories: ['python'],
      year: '2026',
      scaleLabel: '$10.83B Market · 84 Quarters',
      thumbnail: 'assets/images/optimized/telecom_01_series.webp',
      thumbnailAlt: 'Egypt Telecommunications Sector 2002-2022 Annual and Quarterly USD Series',
      kpis: [
        { value: '$10.83B', label: '2022 Total USD' },
        { value: '+10.13%', label: 'Full-Period CAGR' },
        { value: 'R² 0.707', label: 'Annual OLS Fit' }
      ],
      objective: 'Audit 21 years (84 quarters) of Egyptian telecom sector revenue in EGP & USD using World Bank FX/GDP feeds, isolating structural breaks and forecasting 2023–2025.',
      objectiveAr: 'تحليل 21 عاماً (84 ربعاً) من إيرادات قطاع الاتصالات المصري بالجنيه والدولار بالربط مع بيانات البنك الدولي وعزل التحولات الهيكلية والتنبؤ حتى 2025.',
      approach: 'Audited Excel source anomalies (trailing whitespace, 8 hardcoded totals), converted EGP to USD via World Bank WDI FX rates, ran ANOVA/Kruskal-Wallis seasonality tests, and fitted OLS trend models.',
      approachAr: 'تدقيق أخطاء ملف المصدر وتحويل الإيرادات بسعر الصرف الرسمي للبنك الدولي وإجراء اختبارات الموسمية ANOVA وبناء نماذج انحدار خطي OLS.',
      achievement: 'Tracked sector growth from $1.57B (2002) to $10.83B (2022), private share shift from 27.65% to 79.70%, and 2023–2025 forecasts with 95% prediction intervals.',
      achievementAr: 'رصد نمو القطاع من 1.57 إلى 10.83 مليار دولار وتحول حصة القطاع الخاص من 27.65% إلى 79.70% مع توقعات 2023–2025.',
      techStack: ['Python', 'Pandas', 'World Bank WDI', 'OLS Forecast'],
      github: 'https://github.com/MohamedGomaa11111',
      githubLabel: 'GitHub Profile',
      architecture: {
        description: 'Reproducible macroeconomic analytics pipeline combining read-only Excel data auditing with World Bank WDI FX and GDP series.',
        components: [
          'Data Quality Audit: Flagged trailing-space headers, Quarter-then-Year sorting, and 8 hardcoded Total formula cells.',
          'FX & GDP Integration: Mapped World Bank WDI PA.NUS.FCRF & NY.GDP.MKTP.CD indicators across 2002–2022.',
          'Structural Break Tests: Isolated 2006 (+145.02% jump) & 2012 breaks; computed chain-linked neutral CAGRs.',
          'Seasonality & OLS Forecast: Detrended ANOVA (F = 6.398, p = 0.0006) + 2023–2025 linear forecasts with 95% PI.'
        ]
      },
      visuals: [
        { src: 'assets/images/optimized/telecom_01_series.webp', caption: 'Annual & Quarterly Revenue Series (2002–2022, US$ Million)' },
        { src: 'assets/images/optimized/telecom_02_yoy.webp', caption: 'Year-over-Year Growth % in USD (2006 Jump +145.02%, 2017 Drop -27.37%)' },
        { src: 'assets/images/optimized/telecom_03_share.webp', caption: 'Public vs. Private Sector Share Shift (Private: 27.65% → 79.70%)' },
        { src: 'assets/images/optimized/telecom_04_forecast.webp', caption: 'OLS Linear Trend & 2023–2025 Forecast with 95% Prediction Intervals' }
      ],
      findings: [
        'Total annual USD revenue expanded from $1.57B (2002) to $10.83B (2022) — +10.13% raw CAGR (+16.12% private).',
        'Private sector share surged from 27.65% in 2002 to 79.70% in 2022.',
        '2017 FX devaluation drove the sharpest annual USD contraction (-27.37%), followed by a strong 2018–2022 rebound.',
        'Annual OLS forecast projects $9.63B (2023), $9.98B (2024), and $10.33B (2025) with R² = 0.7070.'
      ]
    },

    {
      id: 'ai_analyst',
      index: '08',
      featured: false,
      title: 'AI Data Analyst Pro',
      titleAr: 'محلل البيانات الذكي',
      subtitle: 'Bilingual Auto-Clean, Auto-EDA & Text-to-Chart Web Platform',
      categoryLabel: 'Python & AI Applications',
      categoryLabelAr: 'Python وتطبيقات الذكاء الاصطناعي',
      categories: ['python', 'ai'],
      year: '2026',
      scaleLabel: 'Live Web App',
      thumbnail: null,
      fallbackVariant: 'ai_blueprint',
      thumbnailAlt: 'AI Data Analyst Pro Architecture Preview',
      objective: 'Bridge raw messy CSV/Excel files and executive insights through deterministic Python cleaning paired with natural-language Arabic/English charting.',
      objectiveAr: 'ربط الملفات الخام غير المنظمة بالرؤى التنفيذية عبر تنظيف بايثون الآلي والاستعلام باللغة الطبيعية بالعربية والإنجليزية.',
      approach: 'Engineered a Streamlit app uniting a one-click governance pipeline (snake_case, null normalization, IQR winsorization) with Google Gemini generating Plotly code.',
      approachAr: 'تطوير تطبيق Streamlit يجمع بين تنظيف البيانات ومعالجة القيم الشاذة (IQR) ودمج Google Gemini لتوليد رسوم Plotly.',
      achievement: 'Ships live Data Quality Health Score (0–100%), step-by-step audit logging, multi-model Gemini fallback, and full Arabic RTL + English LTR UI.',
      achievementAr: 'يتضمن مؤشر صحة جودة البيانات (0–100%) وسجل تدقيق كامل وتبديل تلقائي بين نماذج Gemini وواجهة ثنائية اللغة.',
      techStack: ['Python', 'Streamlit', 'Google Gemini', 'Plotly'],
      github: 'https://github.com/MohamedGomaa11111/ai-data-analyst',
      liveDemo: 'https://ai-data-analyst.streamlit.app',
      architecture: {
        description: 'Hybrid Python runtime combining deterministic local preprocessing with resilient cloud LLM chart code generation.',
        components: [
          'Smart Auto-Clean: snake_case headers, hidden null normalization, duplicate removal, and protected ID/SKU inference.',
          'Statistical Outlier Control: 1.5×IQR Winsorization preserving dataset row count.',
          'Auto-EDA Engine: Automated schema profiling, histograms, Top-N bars, time series, and Pearson heatmaps.',
          'Text-to-Chart AI: Bilingual natural language prompts generating Plotly Express visuals.'
        ]
      },
      visuals: [],
      visualFallbackNote: 'Launch the live Streamlit app or visit the GitHub repository to explore all interactive modules.',
      findings: [
        'One-Click Auto-Clean pipeline resolves formatting, hidden nulls, duplicates, and domain-safe types.',
        'Full Arabic RTL & English LTR interface with automatic multi-model Gemini API fallback.'
      ]
    },

    {
      id: 'global_importers',
      index: '09',
      featured: false,
      title: 'Global Importers Enterprise Sales',
      titleAr: 'لوحة مبيعات المستوردين العالمية',
      subtitle: 'Margin Audit & International Distribution Performance',
      categoryLabel: 'Power BI & Financial BI',
      categoryLabelAr: 'Power BI والتحليل المالي',
      categories: ['powerbi'],
      year: '2026',
      scaleLabel: '$20M Gross Sales',
      thumbnail: 'assets/images/projects/global_importers/dashboard_preview.jpg',
      thumbnailAlt: 'Global Importers Enterprise Sales Power BI Dashboard',
      objective: 'Centralize executive visibility over $20M+ in international sales to verify true product-line profitability after supply chain costs.',
      objectiveAr: 'توحيد الرؤية التنفيذية لمبيعات دولية تتجاوز 20 مليون دولار والتحقق من صافي ربحية كل خط منتج بعد التكاليف.',
      approach: 'Built an automated Power Query ETL pipeline feeding a clean Power BI Star Schema with DAX measures for Cost, Profit, Margin %, and state-level rankings.',
      approachAr: 'بناء مسار ETL في Power Query ونموذج Star Schema مع مقاييس DAX للتكلفة والأرباح ونسب الربحية.',
      achievement: 'Audited $20M total sales, 1M units sold, $9.96M total cost, and verified a 49.92% profitability margin led by Road Bikes ($7.5M) & California ($2.5M).',
      achievementAr: 'تدقيق مبيعات بقيمة 20 مليون دولار ومليون وحدة مباعة بتكلفة 9.96 مليون ونسبة ربحية 49.92%.',
      techStack: ['Power BI', 'DAX', 'Power Query', 'Star Schema'],
      github: 'https://github.com/MohamedGomaa11111/Global-Importers-Sales-Dashboard',
      architecture: {
        description: 'Financial dimensional model connecting sales facts to Fiscal Calendar, Product, Geography, and Salesperson dimensions.',
        components: [
          'Power Query ETL: Cleansed multi-year distribution records (2019–2024).',
          'Star Schema: 1:* relationships enabling slicing by Year, Quarter, Month, Customer, Product, and Salesperson.',
          'Geographic Ranking: California ($2.5M), New York ($2.1M), and Texas ($1.8M) lead state sales.'
        ]
      },
      visuals: [
        { src: 'assets/images/projects/global_importers/dashboard_preview.jpg', caption: 'Global Importers Team Sales Report — $20M Sales, 1M Qty, $9.96M Cost, 49.92% Profitability' }
      ],
      findings: [
        'Audited $20M total sales and 1M units sold against $9.96M cost (49.92% profitability).',
        'Road Bikes ($7.5M), Mountain Bikes ($5.2M), and Touring Bikes ($3.1M) anchor revenue.'
      ]
    },

    {
      id: 'amazon_customer',
      index: '10',
      featured: false,
      title: 'Amazon Customer Retention Intelligence',
      titleAr: 'تحليل ولاء وتسرب عملاء أمازون',
      subtitle: 'Cohort Repurchase Velocity & Churn Account Isolation',
      categoryLabel: 'Power BI & Customer Analytics',
      categoryLabelAr: 'Power BI وتحليل العملاء',
      categories: ['powerbi'],
      year: '2026',
      scaleLabel: '77.13% Repeat Rate',
      thumbnail: 'assets/images/projects/amazon_customer/dashboard_preview.jpg',
      thumbnailAlt: 'Amazon Customer Analytics Power BI Dashboard',
      objective: 'Measure customer retention velocity, repeat vs. one-time purchasing behavior, and category-level churn exposure to optimize retention spend.',
      objectiveAr: 'قياس سرعة الاحتفاظ بالعملاء ونسب تكرار الشراء وتحديد حسابات العملاء المفقودين.',
      approach: 'Designed a customer-centric Star Schema in Power BI with dynamic DAX lifecycle classification (Active vs. Inactive, New vs. Returning) and monthly cohort curves.',
      approachAr: 'بناء نموذج Star Schema يتمحور حول العميل مع مقاييس DAX لتصنيف العملاء النشطين وغير النشطين.',
      achievement: 'Quantified a 77.13% repeat buyer rate vs. 22.87% one-time buyers and isolated ~2K churned customer accounts across 2022–2025.',
      achievementAr: 'رصد معدل تكرار شراء بنسبة 77.13% مقابل 22.87% لمرة واحدة وعزل نحو 2000 عميل متسرب.',
      techStack: ['Power BI', 'DAX', 'Star Schema', 'Cohort Analysis'],
      github: 'https://github.com/MohamedGomaa11111/Enterprise-Revenue-Dashboard',
      architecture: {
        description: '3-page customer & product analytics workbook supporting lifecycle filtering by Year, Category, Segment, and Status.',
        components: [
          'Lifecycle Classification: DAX measures distinguishing Active vs. Inactive accounts.',
          'Retention KPIs: 2K New Customers, 77.13% Repeat Rate, 22.87% One-Time %, 2K Churned Customers.'
        ]
      },
      visuals: [
        { src: 'assets/images/projects/amazon_customer/dashboard_preview.jpg', caption: 'Amazon Customer Retention Page (2 of 3) — 77.13% Repeat Rate & 2K Churn' }
      ],
      findings: [
        'Confirmed a 77.13% repeat buyer rate vs. 22.87% one-time purchasers.',
        'Isolated approximately 2K churned accounts for targeted recovery campaigns.'
      ]
    },

    {
      id: 'cost_of_living',
      index: '11',
      featured: false,
      title: 'Global Cost of Living Crisis 2026',
      titleAr: 'تحليل أزمة تكاليف المعيشة العالمية 2026',
      subtitle: 'Multivariate Macro Affordability, Inflation & Oil Shock EDA',
      categoryLabel: 'Python & Statistical EDA',
      categoryLabelAr: 'Python والتحليل الإحصائي',
      categories: ['python'],
      year: '2026',
      scaleLabel: '9 Analytical Charts',
      thumbnail: 'assets/images/projects/cost_of_living/cost_of_living_chart_1.png',
      thumbnailAlt: 'Top 10 Countries by Cost of Living Index',
      objective: 'Quantify global cost-of-living disparities across countries and cities, examining how salaries, groceries, inflation, and oil-shock exposure interact.',
      objectiveAr: 'تحليل فجوات تكاليف المعيشة عالمياً ودراسة العلاقة بين الرواتب والغذاء والتضخم وصدمات الطاقة.',
      approach: 'Executed EDA in Python (Pandas, NumPy) with normalized comparison heatmaps, scatter regressions, and 9 analytical Matplotlib/Seaborn visuals.',
      approachAr: 'تنفيذ تحليل استكشافي بـ Python مع خرائط حرارية ومخططات تبعثر و9 رسوم بيانية تحليلية.',
      achievement: 'Benchmarked crisis vs. stable economies (81.3 vs. 44.8 index; rent 53.4 vs. 19.6) and top inflation hotspots (Argentina 48.5%, Lebanon 16.2%, Turkey 15.2%).',
      achievementAr: 'مقارنة الاقتصادات المتأزمة والمستقرة (81.3 مقابل 44.8) ورصد أعلى دول التضخم.',
      techStack: ['Python', 'Pandas', 'NumPy', 'Seaborn'],
      github: 'https://github.com/MohamedGomaa11111/global-cost-of-living-crisis-2026',
      architecture: {
        description: 'Reproducible Jupyter Notebook statistical EDA pipeline outputting 9 verified comparison charts.',
        components: [
          'Comparative Grouping: High Crisis vs. Low Crisis and High Pop vs. Low Pop cohorts.',
          'Verified Chart Suite: Rankings, oil-shock heatmaps, correlations, groceries, and inflation.'
        ]
      },
      visuals: [
        { src: 'assets/images/projects/cost_of_living/cost_of_living_chart_1.png', caption: 'Top 10 Countries by Cost of Living Index' },
        { src: 'assets/images/projects/cost_of_living/cost_of_living_chart_2.png', caption: 'Top 10 Cities (High Oil Shock) Heatmap' },
        { src: 'assets/images/projects/cost_of_living/cost_of_living_chart_3.png', caption: 'Cost of Living vs. Avg Monthly Net Salary' },
        { src: 'assets/images/projects/cost_of_living/cost_of_living_chart_4.png', caption: 'High Crisis vs. Low Crisis Countries Heatmap' },
        { src: 'assets/images/projects/cost_of_living/cost_of_living_chart_9.png', caption: 'Top 10 Countries by Inflation Rate (2025)' }
      ],
      findings: [
        'Switzerland, Iceland, and Norway top the global Cost of Living Index.',
        'High Crisis economies average 81.3 cost index vs. 44.8 in Low Crisis nations.'
      ]
    },

    {
      id: 'orders',
      index: '12',
      featured: false,
      title: 'Orders & Revenue City Analytics',
      titleAr: 'تحليل الطلبات والإيرادات حسب المدن',
      subtitle: 'Category Contribution, Fulfillment Status & City Heatmap EDA',
      categoryLabel: 'Python & Commercial EDA',
      categoryLabelAr: 'Python وتحليل المبيعات',
      categories: ['python'],
      year: '2026',
      scaleLabel: '7 Analytical Charts',
      thumbnail: 'assets/images/projects/orders/orders_chart_5.png',
      thumbnailAlt: 'Sales Heatmap City vs Category',
      objective: 'Break down electronics order revenue across categories, items, cities, and fulfillment statuses to isolate pending bottlenecks.',
      objectiveAr: 'تفكيك إيرادات طلبات الإلكترونيات حسب الفئة والمنتج والمدينة وحالة التنفيذ.',
      approach: 'Processed transactional order logs in Python (Pandas) to build city-by-category matrices, fulfillment completion splits, and contribution charts.',
      approachAr: 'تحليل سجلات الطلبات بـ Python وبناء مصفوفات تقاطعية للمدن والفئات وتوزيع حالات التنفيذ.',
      achievement: 'Revealed Laptop (43.0%) & Digital Camera (39.0%) drive 82% of top-5 share, 29.9% pending order rate, and Jeddah/Abu Dhabi/Riyadh peaks.',
      achievementAr: 'كشف استحواذ اللابتوب والكاميرات على 82% من المساهمة ومعدل طلبات معلقة 29.9%.',
      techStack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
      github: 'https://github.com/MohamedGomaa11111/Orders-Analysis',
      architecture: {
        description: 'End-to-end Python exploratory workflow generating 7 commercial fulfillment visualizations.',
        components: [
          'Fulfillment Tracking: Done (70.1%) vs. Pending (29.9%) orders by category and city.',
          'Cross-Tab Heatmap: City × Category revenue concentration matrix.'
        ]
      },
      visuals: [
        { src: 'assets/images/projects/orders/orders_chart_5.png', caption: 'Sales Heatmap: City × Category' },
        { src: 'assets/images/projects/orders/orders_chart_1.png', caption: 'Sales by Category' },
        { src: 'assets/images/projects/orders/orders_chart_3.png', caption: 'Order Status Distribution (70.1% Done vs 29.9% Pending)' },
        { src: 'assets/images/projects/orders/orders_chart_7.png', caption: 'Top-5 Category Contribution %' }
      ],
      findings: [
        'Laptop (43.0%) and Digital Camera (39.0%) drive 82.0% of top-5 category share.',
        '29.9% of tracked orders remain Pending vs. 70.1% Done.'
      ]
    },

    {
      id: 'retail_sales',
      index: '13',
      featured: false,
      title: 'Retail Sales Power BI Dashboard',
      titleAr: 'لوحة أداء مبيعات التجزئة',
      subtitle: 'Omnichannel Split, Customer Segments & Regional KSA Map',
      categoryLabel: 'Power BI & Commercial BI',
      categoryLabelAr: 'Power BI وتحليل التجزئة',
      categories: ['powerbi'],
      year: '2026',
      scaleLabel: '99M Total Sales',
      thumbnail: 'assets/images/projects/retail_sales/dashboard_preview.png',
      thumbnailAlt: 'Retail Sales Power BI Dashboard',
      objective: 'Give regional retail management real-time visibility into channel mix, customer satisfaction, loyalty segmentation, and geographic demand.',
      objectiveAr: 'منح إدارة التجزئة رؤية فورية لتوزيع القنوات ومستويات رضا العملاء والتوزيع الجغرافي.',
      approach: 'Consolidated multi-manager retail data in Power BI with synchronized slicers, KSA city mapping, and DAX customer segmentation splits.',
      approachAr: 'توحيد بيانات المبيعات داخل Power BI مع فلاتر متزامنة وخريطة جغرافية للمدن.',
      achievement: 'Exposed 93.33% Online dominance (92M) vs. 6.67% Store (7M), gender split (54.92% / 45.08%), and key KSA hubs.',
      achievementAr: 'كشف هيمنة القناة الرقمية بنسبة 93.33% (92 مليون) مقابل 6.67% للفروع.',
      techStack: ['Power BI', 'DAX', 'Data Modeling', 'Geo Mapping'],
      github: 'https://github.com/MohamedGomaa11111/Retail-Sales-PowerBI-Dashboard',
      architecture: {
        description: 'Interactive dark-mode retail dashboard with Manager, Employee, Category, and Date slicers.',
        components: [
          'Channel Mix: Online (92M / 93.33%) vs. Store (7M / 6.67%).',
          'Geospatial Layer: Riyadh, Jeddah, Mecca, Medina, Tabuk, and Al Khobar.'
        ]
      },
      visuals: [
        { src: 'assets/images/projects/retail_sales/dashboard_preview.png', caption: 'Retail Sales Power BI Dashboard — Channel Mix & Regional Map' }
      ],
      findings: [
        'Online channel drives 93.33% of revenue (92M) compared to 6.67% in stores (7M).',
        'Loyal Customers form the largest revenue cohort ahead of Retail and New Customers.'
      ]
    },

    {
      id: 'executive_sales',
      index: '14',
      featured: false,
      title: 'Executive Sales Insights Dashboard',
      titleAr: 'لوحة الرؤى التنفيذية للمبيعات',
      subtitle: 'Light-Theme Commercial KPI Scorecard & Rep Contribution',
      categoryLabel: 'Power BI & Executive BI',
      categoryLabelAr: 'Power BI والتقارير التنفيذية',
      categories: ['powerbi'],
      year: '2026',
      scaleLabel: '126K Revenue · 85 Orders',
      thumbnail: 'assets/images/projects/executive_sales/dashboard_preview.jpg',
      thumbnailAlt: 'Executive Sales Insights Power BI Dashboard',
      objective: 'Provide commercial managers with a clean KPI scorecard tracking monthly momentum, top SKUs, and sales rep contribution.',
      objectiveAr: 'تزويد المديرين التجاريين بلوحة مؤشرات واضحة لتتبع الزخم الشهري وحصص مندوبي المبيعات.',
      approach: 'Crafted a high-legibility Power BI scorecard with monthly slicer buttons (Jan–May), combo trend bars, and team share breakdown.',
      approachAr: 'تصميم لوحة Power BI عالية الوضوح مع أزرار تصفية شهرية ومقارنة أداء المندوبين.',
      achievement: 'Summarized 126K revenue, 284 units, 85 orders (1.48K AOV) with balanced rep shares (13.36%–18.49%) led by Laptop Stand (24K).',
      achievementAr: 'تلخيص 126 ألف إيرادات و284 وحدة و85 طلب وتوازن حصص المندوبين بين 13.36% و18.49%.',
      techStack: ['Power BI', 'DAX', 'KPI Scorecards', 'Trends'],
      github: 'https://github.com/MohamedGomaa11111/Executive-Sales-Insights-PowerB',
      architecture: {
        description: 'Lightweight executive scorecard model built for instant monthly review sessions.',
        components: [
          'KPI Strip: Revenue (126K), Units (284), Orders (85), AOV (1.48K).',
          'Team Distribution: Donut & column comparison across 6 sales representatives.'
        ]
      },
      visuals: [
        { src: 'assets/images/projects/executive_sales/dashboard_preview.jpg', caption: 'Executive Sales Performance Dashboard — 126K Revenue & Rep Share' }
      ],
      findings: [
        'Total Revenue reached 126K across 284 units and 85 orders (Jan–May).',
        'Sales contribution is led by Nour (18.49%) and Sara (18.48%).'
      ]
    }
  ];

  const caseStudiesMap = {};
  PROJECTS_DATA.forEach((p) => {
    caseStudiesMap[p.id] = Object.assign({}, p, {
      category: p.categoryLabel,
      overview: {
        challenge: p.objective,
        approach: p.approach,
        impact: p.achievement
      }
    });
  });

  global.FILTER_CATEGORIES = FILTER_CATEGORIES;
  global.PROJECTS_DATA = PROJECTS_DATA;
  global.caseStudiesData = caseStudiesMap;
})(window);
