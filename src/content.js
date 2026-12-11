import neuronalCover from "./assets/books/goodreads/21192738.jpg";
import principlesCover from "./assets/books/goodreads/826396.jpg";
import theoreticalCover from "./assets/books/goodreads/170015.jpg";
import digitalDesignCover from "./assets/books/goodreads/2558730.jpg";
import madonnaCover from "./assets/books/goodreads/27793819.jpg";

export const profile = {
  name: "Nijat Mahmudov",
  title: "Electrical Engineer",
  intro: "This is where I share what I’ve been working on and what I’ve learned.",
  secondary: "Start with my projects, or take a look at my literature notes.",
  current: "Currently an M.Sc. student at University College London.",
  location: "London, United Kingdom",
  email: "nijat.mahmudov.26@ucl.ac.uk",
};

export const updates = [
  { title: "CV updated with the UCL Dynamic Systems Lab and my MIT thesis topic", date: "Dec 2026", targetPage: "cv" },
  { title: "Research page updated with my undergraduate thesis", date: "Dec 2026", targetPage: "research" },
  { title: "Literature Review updated with datacenter & power electronics notes", date: "Dec 2026", targetPage: "reviews" },
];

export const books = [
  { title: "Neuronal Dynamics", cover: neuronalCover },
  { title: "Principles of Neural Science", cover: principlesCover },
  { title: "Theoretical Neuroscience", cover: theoreticalCover },
  { title: "Digital Design & Computer Architecture", cover: digitalDesignCover },
  { title: "Madonna in a Fur Coat", cover: madonnaCover },
];

export const goals = [
  "Box for 3+ months",
  "Earn $2,000+/month",
  "Choose a good university for my master's",
  "Buy a watch",
  "Finish 5+ books",
  "Remember birthdays",
];

export const quests = [
  { title: "Launch the first version of this website", date: "2026" },
  { title: "Complete an independent research project", date: "2025" },
  { title: "Organize a collaborative workshop", date: "2025" },
  { title: "Create a twelve-poster collection", date: "2024" },
];

export const projects = [
  {
    number: "01",
    title: "Dynamic Equivalent Modelling of Complex Electrical Distribution Networks",
    kind: "Undergraduate Thesis",
    year: "2026",
    description: "Developed dynamic equivalent models for complex electrical distribution networks, using MATLAB/Simulink and DIgSILENT PowerFactory for modelling and analysis.",
  },
  {
    number: "02",
    title: "MIL-STD-1553 to Ethernet Bridge Board",
    kind: "Turkish Aerospace (TUSAŞ)",
    year: "2026",
    description: "Designed a bridge board around an STM32 microcontroller and a HI-3584 transceiver, with TVS protection and EMI filtering for MIL-STD-461 requirements, on a 4-layer PCB in Altium Designer.",
  },
  {
    number: "03",
    title: "USB-to-UART Converter with Automatic RS-232/485/422 Switching",
    kind: "Baykar Technologies",
    year: "2026",
    description: "Designed an STM32F407-based converter that switches protocols automatically, and developed its schematics and PCB layout with a focus on signal integrity.",
  },
  {
    number: "04",
    title: "12-Layer FPGA + DDR Memory PCB",
    kind: "ITU Microelectronics Lab",
    year: "2024–26",
    description: "Designed a 12-layer PCB integrating an FPGA and DDR memory in Mentor Xpedition, applying layout practices for power supplies, sensing circuits, differential pairs and length-matched traces.",
  },
  {
    number: "05",
    title: "RISC-V Architecture Project",
    kind: "Computer Architecture",
    year: "ITU",
    description: "Worked on a RISC-V architecture project as part of my undergraduate engineering studies.",
  },
];

export const posters = [
  { title: "After the Image", year: "2026", color: "#bf4d31" },
  { title: "No Fixed Address", year: "2025", color: "#466b57" },
  { title: "Open Until Late", year: "2025", color: "#caa54a" },
  { title: "A Room for Ideas", year: "2024", color: "#49688a" },
];


const scholar = (query) => `https://scholar.google.com/scholar?q=${encodeURIComponent(query)}`;

export const literatureCategories = [
  {
    title: "Datacenter Energy & Grid Impact",
    subtitle: "How much electricity datacenters actually use, how fast that is growing, and what it means for the grid.",
    papers: [
      {
        id: "masanet-2020",
        number: "01",
        title: "Masanet et al. (2020) – Recalibrating global data center energy-use estimates",
        authors: "Eric Masanet, Arman Shehabi, Nuoa Lei, Sarah Smith and Jonathan Koomey",
        publication: "Science (2020)",
        kind: "Datacenter Energy",
        year: "2020",
        url: scholar("Recalibrating global data center energy-use estimates Masanet 2020"),
        details: {
          whyReading: "Before working on datacenter power demand, I wanted a reliable baseline. A lot of the numbers quoted about datacenter electricity use are extrapolations, and this paper is one of the most cited attempts to build the estimate bottom-up instead.",
          concepts: [
            {
              heading: "Bottom-Up Estimation",
              text: "Builds global energy use from installed server, storage and network stock, combined with efficiency trends, instead of scaling up headline traffic figures."
            },
            {
              heading: "Efficiency Offsetting Growth",
              text: "Shows that between 2010 and 2018 computing output grew many times over while total datacenter energy use grew only slightly, thanks to better hardware, virtualization and hyperscale facilities."
            },
            {
              heading: "Limits of Past Gains",
              text: "Warns that these efficiency gains may not keep pace with future demand, which makes better monitoring and modelling important."
            }
          ],
          connection: "This is the starting point for how I think about datacenter demand at UCL and in my upcoming work with the MIT Energy Initiative: any model of grid impact has to start from a defensible estimate of what the facilities draw today."
        }
      },
      {
        id: "shehabi-2024",
        number: "02",
        title: "Shehabi et al. (2024) – 2024 United States Data Center Energy Usage Report",
        authors: "Arman Shehabi, Sarah J. Smith, Alex Hubbard, Alex Newkirk, Nuoa Lei, et al.",
        publication: "Lawrence Berkeley National Laboratory (2024)",
        kind: "Datacenter Energy",
        year: "2024",
        url: scholar("2024 United States Data Center Energy Usage Report Shehabi"),
        details: {
          whyReading: "The 2020 picture changed quickly once GPU-heavy AI workloads took off. I read this report to see how the trend line moved and how the authors model future scenarios.",
          concepts: [
            {
              heading: "AI-Driven Growth",
              text: "Documents the sharp rise in US datacenter electricity use since 2017, driven largely by GPU-accelerated servers."
            },
            {
              heading: "Scenario Ranges",
              text: "Projects demand to 2028 as a range rather than a single number, reflecting uncertainty in hardware shipments, utilization and cooling."
            },
            {
              heading: "Cooling & Infrastructure",
              text: "Breaks energy use down into IT load and infrastructure overhead, including different cooling technologies."
            }
          ],
          connection: "This report frames the problem I'm most interested in: GPU computing is now a real load on the grid, and understanding its demand profile is a power-systems question as much as a computing one."
        }
      },
    ],
  },
  {
    title: "Warehouse-Scale Computing & Power Provisioning",
    subtitle: "How large compute facilities are designed, powered and run, from the server up to the building.",
    papers: [
      {
        id: "barroso-2018",
        number: "03",
        title: "Barroso, Hölzle & Ranganathan (2018) – The Datacenter as a Computer: Designing Warehouse-Scale Machines",
        authors: "Luiz André Barroso, Urs Hölzle and Parthasarathy Ranganathan",
        publication: "Morgan & Claypool, Synthesis Lectures on Computer Architecture, 3rd ed. (2018)",
        kind: "Warehouse-Scale Computing",
        year: "2018",
        url: scholar("The Datacenter as a Computer Designing Warehouse-Scale Machines third edition"),
        details: {
          whyReading: "Coming from electronics, I knew how to design a single board, but not how thousands of servers are put together into one facility. This book is the standard overview from the people who built Google's datacenters.",
          concepts: [
            {
              heading: "The Facility as One Machine",
              text: "Treats a datacenter as a single computer whose hardware, software, power and cooling must be designed together."
            },
            {
              heading: "Power Distribution & Cooling",
              text: "Walks through the power chain from utility feed, through UPS and PDUs, down to the server, and how cooling systems are sized around it."
            },
            {
              heading: "Energy Proportionality & PUE",
              text: "Explains why servers should use power in proportion to their load, and how Power Usage Effectiveness measures facility overhead."
            }
          ],
          connection: "It gives me the system-level picture I need for my research on GPU computing and datacenters, and connects it back to the power electronics side I studied at ITU."
        }
      },
      {
        id: "fan-2007",
        number: "04",
        title: "Fan, Weber & Barroso (2007) – Power Provisioning for a Warehouse-Sized Computer",
        authors: "Xiaobo Fan, Wolf-Dietrich Weber and Luiz André Barroso",
        publication: "ISCA (2007)",
        kind: "Warehouse-Scale Computing",
        year: "2007",
        url: scholar("Power provisioning for a warehouse-sized computer Fan Weber Barroso"),
        details: {
          whyReading: "I wanted to understand how operators decide how much power capacity a facility really needs, since that is exactly the number a grid operator cares about.",
          concepts: [
            {
              heading: "Nameplate vs. Real Peak",
              text: "Shows that actual peak power is well below the sum of server nameplate ratings, and that the gap grows as more machines are aggregated."
            },
            {
              heading: "Simple Power Models",
              text: "Estimates server power from CPU utilization with a simple model that is accurate enough for facility-level planning."
            },
            {
              heading: "Oversubscription",
              text: "Argues that facilities can safely host more servers than nameplate ratings suggest, with power capping as a safety net."
            }
          ],
          connection: "The same aggregation logic applies when modelling datacenter demand on the grid, which is one of the topics I'll be working on in the datacenter power demand collaboration at MIT."
        }
      },
      {
        id: "patterson-2021",
        number: "05",
        title: "Patterson et al. (2021) – Carbon Emissions and Large Neural Network Training",
        authors: "David Patterson, Joseph Gonzalez, Quoc Le, Chen Liang, Lluis-Miquel Munguia, Daniel Rothchild, David So, Maud Texier and Jeff Dean",
        publication: "arXiv (2021)",
        kind: "Warehouse-Scale Computing",
        year: "2021",
        url: "https://arxiv.org/abs/2104.10350",
        details: {
          whyReading: "GPU and accelerator workloads are what is driving datacenter growth now. I read this paper to see how the energy of a single large training run is actually measured.",
          concepts: [
            {
              heading: "Measuring Training Energy",
              text: "Calculates the energy and carbon of several large models from processor type, runtime, datacenter efficiency and grid carbon intensity."
            },
            {
              heading: "Location & Hardware Matter",
              text: "Shows that the choice of model, processor and datacenter location can change the carbon footprint by orders of magnitude."
            },
            {
              heading: "Reporting Practices",
              text: "Recommends that energy use be reported alongside accuracy for large ML workloads."
            }
          ],
          connection: "This links my M.Sc. interests in datacenters with the GPU computing side of my upcoming M.Sc. thesis research at MIT."
        }
      },
    ],
  },
  {
    title: "Power Electronics & Power Delivery",
    subtitle: "The converters and distribution choices that sit between the grid and the chip.",
    papers: [
      {
        id: "erickson-2020",
        number: "06",
        title: "Erickson & Maksimović (2020) – Fundamentals of Power Electronics",
        authors: "Robert W. Erickson and Dragan Maksimović",
        publication: "Springer, 3rd ed. (2020)",
        kind: "Power Electronics",
        year: "2020",
        url: scholar("Fundamentals of Power Electronics Erickson Maksimovic third edition"),
        details: {
          whyReading: "Power electronics is one of my main interests, and this is the textbook I keep returning to for converter analysis and design.",
          concepts: [
            {
              heading: "Steady-State Converter Analysis",
              text: "Inductor volt-second and capacitor charge balance as a fast way to analyze buck, boost and other topologies."
            },
            {
              heading: "Averaged Modelling & Control",
              text: "Builds small-signal averaged models of switching converters and uses them to design feedback loops."
            },
            {
              heading: "Magnetics",
              text: "Practical design of inductors and transformers, including losses."
            }
          ],
          connection: "It underpins the power-supply and protection parts of my board design work, from power rails on the 12-layer FPGA board to TVS protection and EMI filtering on the MIL-STD-1553 bridge."
        }
      },
      {
        id: "pratt-2007",
        number: "07",
        title: "Pratt, Kumar & Aldridge (2007) – Evaluation of 400V DC Distribution in Telco and Data Centers to Improve Energy Efficiency",
        authors: "Annabelle Pratt, Pavan Kumar and Tomm V. Aldridge",
        publication: "IEEE INTELEC (2007)",
        kind: "Power Electronics",
        year: "2007",
        url: scholar("Evaluation of 400V DC distribution in telco and data centers to improve energy efficiency"),
        details: {
          whyReading: "Every conversion stage between the utility and the processor loses energy. I read this paper to see how much changing the distribution architecture itself could save.",
          concepts: [
            {
              heading: "Counting Conversion Stages",
              text: "Compares conventional AC distribution with UPS against a high-voltage DC bus with fewer AC/DC and DC/DC conversion steps."
            },
            {
              heading: "End-to-End Efficiency",
              text: "Multiplies the efficiencies of each stage to compare whole power chains rather than individual converters."
            },
            {
              heading: "Practical Trade-offs",
              text: "Discusses the safety, standards and equipment availability issues that come with DC distribution."
            }
          ],
          connection: "This is where my power electronics and datacenter interests meet: the efficiency of the power chain inside a facility directly sets how much it draws from the grid."
        }
      },
    ],
  },
  {
    title: "Power Systems Modelling",
    subtitle: "Dynamic models of the networks that large loads like datacenters connect to.",
    papers: [
      {
        id: "kundur-1994",
        number: "08",
        title: "Kundur (1994) – Power System Stability and Control",
        authors: "Prabha Kundur",
        publication: "McGraw-Hill (1994)",
        kind: "Power Systems",
        year: "1994",
        url: scholar("Kundur Power System Stability and Control"),
        details: {
          whyReading: "My undergraduate thesis on dynamic equivalent modelling needed a solid grounding in how power system components are modelled dynamically, and this is the standard reference.",
          concepts: [
            {
              heading: "Component Models",
              text: "Dynamic models of synchronous machines, excitation systems and loads that are used in stability studies."
            },
            {
              heading: "Load Modelling",
              text: "Static and dynamic load models, and why the choice of load model changes simulated system behaviour."
            },
            {
              heading: "Small-Signal & Transient Stability",
              text: "Methods for analyzing how a power system responds to small disturbances and to large faults."
            }
          ],
          connection: "These models were the foundation of my thesis work in MATLAB/Simulink and DIgSILENT PowerFactory, where the aim was to represent a complex distribution network with a simpler equivalent that keeps its dynamic behaviour."
        }
      },
    ],
  },
];

export const literatureReviews = literatureCategories.flatMap((cat) => cat.papers);
export const reviews = literatureReviews;

export const researchDetailThesis = {
  id: "dynamic-equivalent-modelling",
  number: "01",
  title: "Dynamic Equivalent Modelling of Complex Electrical Distribution Networks",
  subtitle: "Simplified dynamic models of distribution networks for power system studies",
  type: "Undergraduate Thesis",
  location: "Istanbul Technical University (ITU), Türkiye",
  tools: "MATLAB/Simulink, DIgSILENT PowerFactory",
  year: "2026",
  color: "#bf4d31",
  sections: {
    problem: {
      title: "The Problem",
      paragraphs: [
        "Modern distribution networks are large and contain many loads and distributed generators. Modelling every component in detail makes system-level dynamic studies slow and hard to manage.",
        "A dynamic equivalent replaces a complex part of the network with a much simpler model that behaves the same way, as seen from the rest of the system."
      ]
    },
    hypothesis: {
      title: "The Approach",
      paragraphs: [
        "In my undergraduate thesis I developed dynamic equivalent models for complex electrical distribution networks."
      ],
      bulletPoints: [
        "Built detailed reference models of the distribution network.",
        "Developed simplified dynamic equivalents of the network.",
        "Compared the equivalents against the detailed models to check that they reproduce the network's dynamic behaviour."
      ]
    },
    architecture: {
      title: "Tools",
      intro: "The modelling and analysis were done with two complementary tools:",
      items: [
        {
          heading: "MATLAB/Simulink",
          text: "Used for building and simulating the dynamic models."
        },
        {
          heading: "DIgSILENT PowerFactory",
          text: "Used for power system modelling and analysis of the distribution network."
        }
      ]
    }
  }
};
