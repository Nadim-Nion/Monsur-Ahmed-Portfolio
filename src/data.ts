export const sections = [
  "Home",
  "About",
  "Research",
  "Experience",
  "Education",
  "Certificates",
  "Contact",
];
export const email = "amonsur.niru@gmail.com";
export const cv = {
  title: "Monsur Ahmed · Europass CV",
  // file: "Monsur-Ahmed.pdf",
  file: "Monsur_Ahmed_New_CV.pdf",
};
const pdfCertificates = [
  "Research Methodology",
  "GIS & Remote Sensing",
  "Master ChatGPT",
  "Basics of Microsoft Power BI",
].map((title, i) => ({ title, file: i + ".pdf", thumbnail: i + ".jpg" }));
const additionalCertificates = [
  // ["image-1.webp", "Master ChatGPT"],
  [
    "image-2.webp",
    "Active Learning Strategies, Lesson Planning, and Assessment",
  ],
  ["image-3.webp", "Certificate for Medium of Instruction"],
  ["image-4.webp", "Teacher Training Workshop"],
  ["image-5.webp", "Coronavirus Disease (COVID-19)"],
  ["image-6.webp", "Invest in Education · Universal Children’s Day 2014"],
  ["image-7.webp", "YouTube Content Creation (YouTubing)"],
  ["image-8.webp", "COVID-19 Awareness and Prevention"],
  ["image-9.webp", "Advanced Program in Digital Marketing"],
  [
    "image-10.webp",
    "Assessment Guidance for Class VI and VII as per National Curriculum 2022",
  ],
  // ["image-11.webp", "YouTubing"],
  ["image-12.webp", "Online Job Search and Career Development (BD Jobs)"],
  // ["image-13.webp", "BD Jobs"],
  [
    "image-14.webp",
    "National Curriculum 2022 · Subject-based Online Training (History and Social Science)",
  ],
  ["image-15.webp", "Coronavirus Disease (COVID-19)"],
  // ["image-16.webp", "Starting Your Company"],
  ["image-16.webp", "Starting Your Company"],
  ["image-17.webp", "Public Speaking Fundamentals"],
  ["image-18.webp", "Windows Operating System and Microsoft Office"],
  ["image-19.webp", "COVID-19 Awareness and Prevention"],
  [
    "image-20.webp",
    "COVID-19: Special Course for Informal Healthcare Providers",
  ],
  ["image-21.webp", "Spoken English"],
  // [
  //   "image-22.webp",
  //   "COVID-19: Special Course for Informal Healthcare Providers",
  // ],
  ["image-23.webp", "English Fundamentals"],
  ["image-24.webp", "Personal Leadership"],
  // ["image-25.webp", "English Fundamentals"],
  [
    "image-26.webp",
    "Online Instructional Course for Class VI and VII Summative Assessment",
  ],
  // ["image-27.webp", "Personal Leadership"],
  // ["image-28.webp", "Public Speaking Fundamentals"],
  ["image-29.webp", "National Curriculum Framework 2021"],
  // ["image-30.webp", "Starting Your Company"],
].map(([thumbnail, title]) => ({
  title,
  // thumbnail,
  // file: thumbnail.replace(/\.(?:jpe?g|png|webp)$/i, ".pdf"),
  thumbnail: `/${thumbnail}`,
  file: `/${thumbnail.replace(/\.(?:jpg|jpeg|png|webp)$/i, ".pdf")}`,
}));
export const certificates = [...pdfCertificates, ...additionalCertificates];

export const history = [
  {
    title: "Research",
    entries: [
      [
        "MSc thesis · 2017",
        "ICT in rural secondary schools",
        "For my thesis, Making Digital Bangladesh, I explored how teachers and students used information and communication technology in rural secondary schools in Matlab Uttar Upazila, Chandpur.",
      ],
      [
        "Feb – Mar 2018",
        "Urban Primary Health Service Project",
        "I surveyed informal settlements for Comilla City Corporation and Dhaka South City Corporation, verified field data and mapped survey results using GIS.",
      ],
    ],
  },
 {
  title: "Experience",
  entries: [
    [
      "October 2026 – Present",
      "Country President · Uplift Nature Organization (UNO)",
      "I represent Uplift Nature Organization in Bangladesh at official meetings and environmental summits. I recruit, coordinate and manage youth volunteers, coordinators and team members. I also plan and lead tree plantation drives, environmental awareness campaigns and climate education programs while preparing monthly activity reports.",
    ],
    [
      "January 2022 – Present",
      "Lecturer · KFT Collegiate School",
      "I teach Geography and Environment, Bangladesh Studies and Global Studies in Matlab South. I supervise student research and have served as Debate Club adviser and president of the Green Campus Initiative.",
    ],
    [
      "April 2018 – December 2021",
      "Territory Officer · Akij Corporation Limited",
      "In Chattogram, I managed sales and distributor relationships, tracked market share and prepared daily and monthly performance reports.",
    ],
    [
      "November 2014",
      "Volunteer · Invest in Education",
      "I participated in a Dhaka program exploring ways to improve education.",
    ],
  ],
},
  {
    title: "Education",
    entries: [
      [
        "2016 – 2017",
        "MSc in Geography and Environment",
        "Jahangirnagar University, Savar · 30 credits. My graduate research focused on digital education in rural Bangladesh.",
      ],
      [
        "2011 – 2016",
        "BSc in Geography and Environment",
        "Jahangirnagar University, Savar · 130 credits. Coursework included hydrology, natural hazards, environmental impact assessment, remote sensing and field surveying.",
      ],
      [
        "Additional training",
        "Research and teaching",
        "Research Methodology at Research Help Bangladesh (2023–24) and teacher training at KFT Collegiate School (2021).",
      ],
    ],
  },
];
