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
    ],
  },
  // Manually configured conference deadlines for deadlines.html (inspired by ccfddl.com)
  // Supported fields per item:
  //   title: short name (e.g., "MICRO")
  //   fullName: full conference title
  //   year: conference year (number or string)
  //   cycle: optional submission cycle label for multi-cycle venues (e.g., "Spring", "Fall")
  //   category: domain tag (e.g., "ARCH", "NET", "EDA")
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
  //   note: optional note (e.g., cycle info or reminder)
  deadlines: [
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
    }
  ]
};
