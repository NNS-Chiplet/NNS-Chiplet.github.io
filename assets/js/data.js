window.SiteData = {
  site: {
    name: "NNS-Chiplet",
    org: "Tsinghua University / Department of Computer Science and Technology",
    email: "zhang-y22@mails.tsinghua.edu.cn"
  },
  // structured data for index page, including research interests, highlights, and news
  // { text: "text", url: "url" }, supports simple markdown style: **bold**, *italic*, <u>underline</u>, [label](url)
  researchInterests: [
    {
      text: "**Interconnect Architectures for Chiplet Systems** - Topology, and underlying physical modeling/optimization"
    },
    {
      text: "**Traffic Management for Chiplet Systems** - Routing, congestion detection/mitigation, traffic scheduling, etc."
    },
    {
      text: "**Buffer Management for Distributed Switching Chips** - Sharing and management of spatial discrete buffer resources."
    },
    {
      text: "**Simulation, Modeling, and Benchmarking for Chiplet Systems** - Perspectives and tools for evaluating chiplet-based system design and optimization."
    },
    {
      text: "**Wafer-scale Integration and 3D-Integration** - Possible evolutionary directions for future chips."
    },
    {
      text: "**Next-Generation Switching Chips** - Chiplet-based or even Wafer-scale switching chip microarchitecture, especially about the organization of switching fabric and traffic & buffer management within the switching chip."
    }
  ],
  highlights: [
    {
      text: "We're continously archiving our knowledge and insights on chiplet systems, refer to the **Articles** section for more details!",
      url: "articles.html"
    },
    {
      text: "The open source of a *Chiplet-specific Simulation Platform* based on BookSim2.0 is on the way!",
      url: "#"
    },
    {
      text: "Several works are in progress or submitted for review, covering nearly all aspects of our listed research interests. Stay tuned!",
      url: "#"
    },
  ],
  news: {
    "2026": [
      {
        text: "[July 2026] Our paper about **NoC Congestion Management** accepted to **MICRO 2026**.",
      },
      {
        text: "[March 2026] Our paper about **On-Chip Buffer Management** accepted to **DAC 2026**.",
      }
    ]
  },
  // customizable-structured data for people, publications, and articles
  people: {
    faculty: [
      {
        name: "Fengyuan Ren",
        role: "Professor, Leader of NNS group and NNS-Chiplet team",
        url: "https://www.cs.tsinghua.edu.cn/csen/info/1309/4350.htm",
        photo: "./assets/images/Prof_Ren.jpg"
      }
    ],
    phd: [
      {
        name: "Yang Zhang",
        role: "PhD Student(2022-)",
        url: "https://zhang12574.github.io/",
        photo: "./assets/images/Yang_Zhang.jpg"
      },
      {
        name: "Xu Wang",
        role: "PhD Student(2023-)",
        url: "https://wg-xu.github.io/",
        photo: "./assets/images/Xu_Wang.jpg"
      }
    ],
    undergrad: [
      {
        name: "Yueyang Yu",
        role: "Undergraduate Student(2023-)",
      }
    ],
    alumni: [
    ]
  },
  publications: {
    "2026": [
      {
        title: "Hermes: Architecting Congestion Management for Large-Scale NoCs",
        authors: ["Yang Zhang", "Xu Wang", "Lei Xu", "Fengyuan Ren"],
        venue: "MICRO 2026",
        url: "",
        pdf: "",
        slides: "",
        code: ""
      },
      {
        title: "CrediX: A Credit-driven Distributed Buffer Management for Large-scale Switching Chips",
        authors: ["Xu Wang", "Yang Zhang", "Danfeng Shan", "Fengyuan Ren"],
        venue: "DAC 2026",
        url: "",
        pdf: "",
        slides: "",
        code: ""
      },
      {
        title: "Q-StaR: A Quasi-Static Routing Scheme for NoCs",
        authors: ["Yang Zhang", "Yiren Zhao", "Xu Wang", "Fengyuan Ren"],
        venue: "Arxiv",
        url: "https://arxiv.org/abs/2603.10637",
        pdf: "",
        slides: "",
        code: ""
      }
    ],
  },
  articles: {
    "chiplet": [
      {
        title: "Chiplet: Scaling Beyond Monolithic Chips",
        enPath: "./Articles/chiplet/why-chiplets-emerged.html",
        cnPath: "./Articles/chiplet/why-chiplets-emerged-cn.html",
        summary: "Why AI-era demand outpaces monolithic scaling, and how chiplets extend system-level growth."
      },
      {
        title: "Chiplet Technology and Interconnection",
        enPath: "./Articles/chiplet/chiplet-and-interconnection.html",
        cnPath: "./Articles/chiplet/chiplet-and-interconnection-cn.html",
        summary: "A concise overview of chiplet technology, covering definitions, system overview, and interconnect technologies."
      },
    ],
    "for_learning": [
      {
        title: "Understanding AXI: From a Single Handshake to NoC",
        enPath: "./Articles/for_learning/AXI-en.html",
        cnPath: "./Articles/for_learning/AXI.html",
        summary: "An interactive primer on AXI4, covering its five channels, handshake and backpressure, bursts, DMA workflows, coherency, NoC ordering, and throughput."
      },
      {
        title: "A Survey of NoC Research Tools",
        enPath: "./Articles/for_learning/NoC-Atlas-en.html",
        cnPath: "./Articles/for_learning/NoC-Atlas.html",
        summary: "An interactive catalog and relationship map of 44 open-source and commercial NoC & chiplet tools—from DSE and cycle-level simulators to RTL generators, verification engines, and STA/EDA flows."
      },
      {
        title: "Conference Deadlines Tracker",
        htmlPath: "./Articles/for_learning/deadlines.html",
        actionLabel: "Open tracker",
        summary: "Live countdowns and rolling timeline for architecture, networking, systems, and EDA conferences."
      },
    ],
  },
  // Manually configured conference deadlines for Articles/for_learning/deadlines.html (inspired by ccfddl.com)
  // Supported fields per item:
  //   title: short name (e.g., "MICRO")
  //   fullName: full conference title
  //   year: conference year (number or string)
  //   cycle: optional submission cycle label for multi-cycle venues (e.g., "Spring", "Fall")
  //   category: domain tag (e.g., "ARCH", "NET", "EDA", "SYS")
  //   rank: CCF rank or custom tag (e.g., "CCF A", "CCF B", "CCF C", "Other")
  //   deadline: "YYYY-MM-DD HH:MM:SS" or "TBD"
  //   abstractDeadline: optional "YYYY-MM-DD HH:MM:SS"
  //   notification: optional "YYYY-MM-DD" (author notification date for this cycle)
  //   lastDeadline: optional "YYYY-MM-DD HH:MM:SS" (latest past paper DDL; used when deadline is TBD or ended)
  //   lastAbstractDeadline: optional "YYYY-MM-DD HH:MM:SS" (latest past abstract DDL)
  //   lastNotification: optional "YYYY-MM-DD" (latest past notification date)
  //   timezone: "AoE" (UTC-12), "UTC+8", "UTC-5", "UTC", etc. (default: "AoE")
  //   date: conference dates (e.g., "Oct 2027")
  //   place: conference location
  //   link: official CFP / website URL
  //   note: optional note (e.g., cycle info, page limit, or reminder)
  deadlines: [
    // --- January ---
    {
      title: "HPDC",
      fullName: "ACM International Symposium on High-Performance Parallel and Distributed Computing",
      year: 2027,
      category: "SYS",
      rank: "CCF A",
      deadline: "TBD",
      lastDeadline: "2026-01-20 23:59:59",
      timezone: "AoE",
      date: "Jun 2027",
      place: "TBD",
      link: "https://www.hpdc.org/",
      note: "12 pages — CFP TBD, projected from past cycle"
    },
    {
      title: "CF",
      fullName: "ACM International Conference on Computing Frontiers",
      year: 2027,
      category: "ARCH",
      rank: "CCF C",
      deadline: "TBD",
      lastDeadline: "2026-01-31 23:59:59",
      timezone: "AoE",
      date: "May 2027",
      place: "TBD",
      link: "https://www.computingfrontiers.org/",
      note: "Full 8 pages (excl. refs), short 4 pages (incl. refs)"
    },
    {
      title: "GLSVLSI",
      fullName: "ACM Great Lakes Symposium on VLSI",
      year: 2027,
      category: "EDA",
      rank: "CCF C",
      deadline: "TBD",
      lastDeadline: "2026-01-31 23:59:59",
      lastNotification: "2026-03-31",
      timezone: "AoE",
      date: "Jun 2027",
      place: "TBD",
      link: "https://www.glsvlsi.org/",
      note: "VLSI & chiplet-adjacent symposium (projected from past cycle)"
    },
    // --- February ---
    {
      title: "SIGCOMM",
      fullName: "ACM SIGCOMM Conference",
      year: 2027,
      category: "NET",
      rank: "CCF A",
      deadline: "2027-02-02 23:59:59",
      lastNotification: "2026-05-11",
      timezone: "AoE",
      date: "Aug 8–12, 2027",
      place: "Bangkok, Thailand",
      link: "https://conferences.sigcomm.org/",
      note: "Single submission cycle per year (unified hard deadline)"
    },
    {
      title: "SPAA",
      fullName: "ACM Symposium on Parallelism in Algorithms and Architectures",
      year: 2027,
      category: "ARCH",
      rank: "CCF B",
      deadline: "TBD",
      lastAbstractDeadline: "2026-02-08 23:59:59",
      lastDeadline: "2026-02-11 23:59:59",
      timezone: "AoE",
      date: "Jul 2027",
      place: "TBD",
      link: "https://spaa.acm.org/",
      note: "10 pages — projected from past AoE schedule"
    },
    // --- March ---
    {
      title: "ISLPED",
      fullName: "IEEE/ACM International Symposium on Low Power Electronics and Design",
      year: 2027,
      category: "EDA",
      rank: "CCF C",
      deadline: "TBD",
      lastDeadline: "2026-03-04 23:59:59",
      lastNotification: "2026-05-13",
      timezone: "AoE",
      date: "Aug 2027",
      place: "TBD",
      link: "https://islped.org/",
      note: "Projected from past cycle"
    },
    {
      title: "HPCC",
      fullName: "IEEE International Conference on High Performance Computing and Communications",
      year: 2027,
      category: "SYS",
      rank: "CCF C",
      deadline: "TBD",
      lastDeadline: "2026-03-23 23:59:59",
      lastNotification: "2026-04-22",
      timezone: "AoE",
      date: "Dec 2027",
      place: "TBD",
      link: "https://www.ieee-hpcc.org/",
      note: "Projected from past cycle"
    },
    {
      title: "CODES+ISSS",
      fullName: "International Conference on Hardware/Software Co-design and System Synthesis (ESWEEK)",
      year: 2027,
      category: "EDA",
      rank: "CCF B",
      deadline: "TBD",
      lastAbstractDeadline: "2026-03-23 23:59:59",
      lastDeadline: "2026-03-30 23:59:59",
      lastNotification: "2026-07-10",
      timezone: "AoE",
      date: "Oct 2027",
      place: "TBD",
      link: "https://esweek.org/",
      note: "≤ 20 pages in ACM Transactions one-column format (ESWEEK)"
    },
    {
      title: "CASES",
      fullName: "International Conference on Compilers, Architectures, and Synthesis for Embedded Systems (ESWEEK)",
      year: 2027,
      category: "ARCH",
      rank: "CCF C",
      deadline: "TBD",
      lastAbstractDeadline: "2026-03-23 23:59:59",
      lastDeadline: "2026-03-30 23:59:59",
      lastNotification: "2026-07-10",
      timezone: "AoE",
      date: "Oct 2027",
      place: "TBD",
      link: "https://esweek.org/",
      note: "≤ 20 pages in ACM Transactions one-column format (ESWEEK)"
    },
    // --- April ---
    {
      title: "SC",
      fullName: "International Conference for High Performance Computing, Networking, Storage, and Analysis",
      year: 2027,
      category: "SYS",
      rank: "CCF A",
      abstractDeadline: "2027-03-25 23:59:59",
      deadline: "2027-04-01 23:59:59",
      notification: "2027-07-01",
      timezone: "AoE",
      date: "Nov 14–19, 2027",
      place: "Denver, CO, USA",
      link: "https://sc27.supercomputing.org/",
      note: "Official SC27 technical papers schedule"
    },
    {
      title: "ASAP",
      fullName: "IEEE International Conference on Application-Specific Systems, Architectures, and Processors",
      year: 2027,
      category: "ARCH",
      rank: "CCF C",
      deadline: "TBD",
      lastAbstractDeadline: "2026-03-29 23:59:59",
      lastDeadline: "2026-04-05 23:59:59",
      lastNotification: "2026-05-13",
      timezone: "AoE",
      date: "Jul 2027",
      place: "TBD",
      link: "https://www.asap-conference.org/",
      note: "Projected from past cycle"
    },
    {
      title: "MICRO",
      fullName: "IEEE/ACM International Symposium on Microarchitecture",
      year: 2027,
      category: "ARCH",
      rank: "CCF A",
      deadline: "TBD",
      lastAbstractDeadline: "2026-03-31 23:59:59",
      lastDeadline: "2026-04-07 23:59:59",
      lastNotification: "2026-07-07",
      timezone: "AoE",
      date: "Oct 2027",
      place: "TBD",
      link: "https://www.microarch.org/",
      note: "MICRO 2027 CFP TBD — projected from MICRO 2026 DDL"
    },
    {
      title: "ICCAD",
      fullName: "IEEE/ACM International Conference on Computer-Aided Design",
      year: 2027,
      category: "EDA",
      rank: "CCF B",
      deadline: "TBD",
      lastAbstractDeadline: "2026-04-07 23:59:59",
      lastDeadline: "2026-04-14 23:59:59",
      lastNotification: "2026-07-11",
      timezone: "AoE",
      date: "Fall 2027",
      place: "TBD",
      link: "https://iccad.com/",
      note: "ICCAD 2027 CFP TBD — projected from ICCAD 2026 DDL"
    },
    {
      title: "ASPLOS",
      fullName: "ACM International Conference on Architectural Support for Programming Languages and Operating Systems",
      year: 2028,
      cycle: "Spring",
      category: "ARCH",
      rank: "CCF A",
      deadline: "TBD",
      lastAbstractDeadline: "2026-04-08 23:59:59",
      lastDeadline: "2026-04-15 23:59:59",
      lastNotification: "2026-07-27",
      timezone: "AoE",
      date: "Spring 2028",
      place: "TBD",
      link: "https://asplos-conference.org/",
      note: "Spring submission cycle — projected from ASPLOS 2027 Spring DDL"
    },
    {
      title: "NSDI",
      fullName: "USENIX Symposium on Networked Systems Design and Implementation",
      year: 2028,
      cycle: "Spring",
      category: "NET",
      rank: "CCF A",
      deadline: "TBD",
      lastAbstractDeadline: "2026-04-16 23:59:59",
      lastDeadline: "2026-04-23 23:59:59",
      lastNotification: "2026-07-23",
      timezone: "AoE",
      date: "May 9–11, 2028",
      place: "Santa Clara, CA, USA",
      link: "https://www.usenix.org/conferences/byname/180",
      note: "Spring submission cycle — projected from NSDI 2027 Spring DDL"
    },
    // --- May ---
    {
      title: "EuroSys",
      fullName: "European Conference on Computer Systems",
      year: 2028,
      cycle: "Spring",
      category: "SYS",
      rank: "CCF A",
      deadline: "TBD",
      lastAbstractDeadline: "2026-05-07 23:59:59",
      lastDeadline: "2026-05-14 23:59:59",
      lastNotification: "2026-08-21",
      timezone: "AoE",
      date: "Spring 2028",
      place: "TBD",
      link: "https://www.eurosys.org/",
      note: "Spring submission cycle — projected from EuroSys 2027 Spring DDL"
    },
    {
      title: "HotI",
      fullName: "IEEE Symposium on High-Performance Interconnects",
      year: 2027,
      category: "NET",
      rank: "CCF C",
      deadline: "TBD",
      lastAbstractDeadline: "2026-05-08 23:59:59",
      lastDeadline: "2026-05-20 23:59:59",
      lastNotification: "2026-06-19",
      timezone: "AoE",
      date: "Aug 2027",
      place: "TBD",
      link: "https://hoti.org/",
      note: "6–8 pages — interconnect-focused symposium"
    },
    {
      title: "NOCS",
      fullName: "ACM/IEEE International Symposium on Networks-on-Chip",
      year: 2027,
      category: "ARCH",
      rank: "CCF C",
      deadline: "TBD",
      lastAbstractDeadline: "2026-05-14 23:59:59",
      lastDeadline: "2026-05-21 23:59:59",
      lastNotification: "2026-07-23",
      timezone: "AoE",
      date: "Oct 2027",
      place: "TBD",
      link: "https://www.nocsymposium.org/",
      note: "8 double-column ACM (sigconf) — check active cycle schedule"
    },
    // --- June ---
    {
      title: "HiPEAC",
      fullName: "International Conference on High Performance and Embedded Architectures and Compilers",
      year: 2028,
      category: "ARCH",
      rank: "CCF B",
      deadline: "TBD",
      lastDeadline: "2026-06-01 23:59:59",
      timezone: "AoE",
      date: "Jan 2028",
      place: "TBD",
      link: "https://www.hipeac.net/",
      note: "ACM TACO journal-first / conference track"
    },
    {
      title: "ICCD",
      fullName: "IEEE International Conference on Computer Design",
      year: 2027,
      category: "ARCH",
      rank: "CCF B",
      deadline: "TBD",
      lastAbstractDeadline: "2026-06-03 23:59:59",
      lastDeadline: "2026-06-10 23:59:59",
      lastNotification: "2026-08-17",
      timezone: "AoE",
      date: "Nov 2027",
      place: "TBD",
      link: "https://www.iccd-conf.com/",
      note: "Projected from ICCD 2026 DDL"
    },
    {
      title: "ICA3PP",
      fullName: "International Conference on Algorithms and Architectures for Parallel Processing",
      year: 2027,
      category: "SYS",
      rank: "CCF C",
      deadline: "TBD",
      lastDeadline: "2026-06-24 23:59:59",
      lastNotification: "2026-07-24",
      timezone: "AoE",
      date: "Oct 2027",
      place: "TBD",
      link: "https://www.ica3pp.org/",
      note: "Projected from past cycle"
    },
    // --- July ---
    {
      title: "HOT CHIPS",
      fullName: "Hot Chips: A Symposium on High Performance Chips",
      year: 2027,
      category: "ARCH",
      rank: "CCF B",
      deadline: "TBD",
      lastDeadline: "2026-07-01 23:59:59",
      lastNotification: "2026-07-21",
      timezone: "AoE",
      date: "Aug 2027",
      place: "TBD",
      link: "https://hotchips.org/",
      note: "Industry & silicon showcase symposium (projected from list)"
    },
    {
      title: "HiPC",
      fullName: "IEEE International Conference on High Performance Computing, Data, and Analytics",
      year: 2027,
      category: "SYS",
      rank: "CCF C",
      deadline: "TBD",
      lastAbstractDeadline: "2026-07-01 23:59:59",
      lastDeadline: "2026-07-08 23:59:59",
      lastNotification: "2026-10-25",
      timezone: "AoE",
      date: "Dec 2027",
      place: "TBD",
      link: "https://hipc.org/",
      note: "Projected from past cycle"
    },
    {
      title: "ASP-DAC",
      fullName: "Asia and South Pacific Design Automation Conference",
      year: 2027,
      category: "EDA",
      rank: "CCF C",
      abstractDeadline: "2026-07-11 23:59:59",
      deadline: "2026-07-18 23:59:59",
      notification: "2026-09-04",
      timezone: "AoE",
      date: "Jan 25–28, 2027",
      place: "Tokyo, Japan",
      link: "https://www.aspdac.com/",
      note: "ASP-DAC 2027 cycle ended — next cycle projected from last DDL"
    },
    {
      title: "HPCA",
      fullName: "IEEE International Symposium on High-Performance Computer Architecture",
      year: 2028,
      category: "ARCH",
      rank: "CCF A",
      deadline: "TBD",
      lastAbstractDeadline: "2026-07-24 23:59:59",
      lastDeadline: "2026-07-31 23:59:59",
      lastNotification: "2026-11-06",
      timezone: "AoE",
      date: "Feb–Mar 2028",
      place: "TBD",
      link: "https://hpca-conf.org/",
      note: "HPCA 2028 CFP TBD — projected from HPCA 2027 DDL"
    },
    // --- September ---
    {
      title: "ASPLOS",
      fullName: "ACM International Conference on Architectural Support for Programming Languages and Operating Systems",
      year: 2028,
      cycle: "Fall",
      category: "ARCH",
      rank: "CCF A",
      deadline: "TBD",
      lastAbstractDeadline: "2026-09-02 23:59:59",
      lastDeadline: "2026-09-09 23:59:59",
      lastNotification: "2026-12-21",
      timezone: "AoE",
      date: "Spring 2028",
      place: "TBD",
      link: "https://asplos-conference.org/",
      note: "Fall submission cycle — projected from ASPLOS 2027 Fall DDL"
    },
    {
      title: "NSDI",
      fullName: "USENIX Symposium on Networked Systems Design and Implementation",
      year: 2028,
      cycle: "Fall",
      category: "NET",
      rank: "CCF A",
      deadline: "TBD",
      lastAbstractDeadline: "2026-09-10 23:59:59",
      lastDeadline: "2026-09-17 23:59:59",
      lastNotification: "2026-12-08",
      timezone: "AoE",
      date: "May 9–11, 2028",
      place: "Santa Clara, CA, USA",
      link: "https://www.usenix.org/conferences/byname/180",
      note: "Fall submission cycle — projected from NSDI 2027 Fall DDL"
    },
    {
      title: "DATE",
      fullName: "Design, Automation & Test in Europe",
      year: 2027,
      category: "EDA",
      rank: "CCF B",
      abstractDeadline: "2026-09-13 23:59:59",
      deadline: "2026-09-20 23:59:59",
      notification: "2026-11-23",
      timezone: "AoE",
      date: "Mar 22–24, 2027",
      place: "Dresden, Germany",
      link: "https://www.date-conference.com/",
      note: "DATE 2027 cycle ended — next cycle projected from last DDL"
    },
    {
      title: "EuroSys",
      fullName: "European Conference on Computer Systems",
      year: 2028,
      cycle: "Fall",
      category: "SYS",
      rank: "CCF A",
      deadline: "TBD",
      lastAbstractDeadline: "2026-09-17 23:59:59",
      lastDeadline: "2026-09-24 23:59:59",
      lastNotification: "2027-01-29",
      timezone: "AoE",
      date: "Spring 2028",
      place: "TBD",
      link: "https://www.eurosys.org/",
      note: "Fall submission cycle — projected from EuroSys 2027 Fall DDL"
    },
    // --- October ---
    {
      title: "ISCAS",
      fullName: "IEEE International Symposium on Circuits and Systems",
      year: 2027,
      category: "EDA",
      rank: "CCF B",
      deadline: "2026-10-15 23:59:59",
      timezone: "AoE",
      date: "May 2027",
      place: "TBD",
      link: "https://ieee-cas.org/",
      note: "ISCAS 2027 cycle ended — next cycle projected from past DDL"
    },
    {
      title: "RTAS",
      fullName: "IEEE Real-Time and Embedded Technology and Applications Symposium",
      year: 2027,
      category: "SYS",
      rank: "CCF B",
      deadline: "2026-10-26 23:59:59",
      timezone: "AoE",
      date: "May 2027",
      place: "TBD",
      link: "https://rtas.org/",
      note: "RTAS 2027 cycle ended — next cycle projected from past DDL"
    },
    // --- November ---
    {
      title: "ISCA",
      fullName: "ACM/IEEE International Symposium on Computer Architecture",
      year: 2027,
      category: "ARCH",
      rank: "CCF A",
      abstractDeadline: "2026-11-10 23:59:59",
      deadline: "2026-11-17 23:59:59",
      notification: "2027-03-26",
      timezone: "AoE",
      date: "Jun 5–9, 2027",
      place: "Atlanta, GA, USA",
      link: "https://iscaconf.org/",
      note: "ISCA 2027 cycle ended — next cycle projected from last DDL"
    },
    {
      title: "DAC",
      fullName: "ACM/IEEE Design Automation Conference",
      year: 2027,
      category: "EDA",
      rank: "CCF A",
      abstractDeadline: "2026-11-11 23:59:59",
      deadline: "2026-11-18 23:59:59",
      notification: "2027-03-08",
      timezone: "AoE",
      date: "Jul 11–14, 2027",
      place: "San Jose, CA, USA",
      link: "https://www.dac.com/",
      note: "DAC 2027 cycle ended — next cycle projected from last DDL"
    },
    // --- December ---
    {
      title: "CCGRID",
      fullName: "IEEE/ACM International Symposium on Cluster, Cloud and Internet Computing",
      year: 2027,
      category: "SYS",
      rank: "CCF C",
      deadline: "2026-12-10 23:59:59",
      timezone: "AoE",
      date: "May 2027",
      place: "TBD",
      link: "https://ccgrid-conference.org/",
      note: "CCGRID 2027 cycle ended — next cycle projected from past DDL"
    },
    // --- TBD / Discontinued ---
    {
      title: "USENIX ATC",
      fullName: "USENIX Annual Technical Conference",
      year: "",
      category: "SYS",
      rank: "CCF A",
      deadline: "TBD",
      timezone: "AoE",
      date: "TBD",
      place: "TBD",
      link: "https://www.usenix.org/conferences/byname/131",
      note: "5 or 11 pages — check USENIX announcements for current conference status"
    }
  ]
};
