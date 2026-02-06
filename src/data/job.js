import vritJobsLogo from "../assets/logo/Growthify.jfif";
import vritTechLogo from "../assets/logo/Growthify.jfif";
import designhubLogo from "../assets/logo/download.jfif";
import cloudworksLogo from "../assets/logo/download.jfif";
import testlabLogo from "../assets/logo/test.jfif";
import appnestLogo from "../assets/logo/Growthify.jfif";
import insightlabsLogo from "../assets/logo/download.jfif";
import growthifyLogo from "../assets/logo/Growthify.jfif";
import techverseLogo from "../assets/logo/download.jfif";
import writenowLogo from "../assets/logo/Growthify.jfif";
import peoplefirstLogo from "../assets/logo/download.jfif";
import deployNowLogo from "../assets/logo/Growthify.jfif";
import pixelcraftLogo from "../assets/logo/download.jfif";
import talentBridgeLogo from "../assets/logo/Growthify.jfif";
import backImg from "../assets/back_img.png";

const jobs = [
  {
    id: 1,
    title: "Frontend Intern",
    company: "Vrit Jobs",
    location: "Kathmandu",
    type: "Internship",
    category: "Frontend",
    openings: 3,
    expiryDate: "20 Feb 2026",
    salary: "15,000 - 20,000/month",
    description: "Learn and build responsive UI components using React.",

    responsibilities: [
      "Build responsive UI components",
      "Assist senior developers",
      "Fix UI bugs",
      "Work with designers",
    ],
    requiredSkills: ["HTML", "CSS", "Basic React"],
    whatYouWillGain: [
      "Hands-on React experience",
      "Real project exposure",
      "Mentorship",
      "Internship certificate",
    ],

    skills: ["HTML", "CSS", "React"],
    companyLogo: vritJobsLogo,
    jobImage: backImg,
  },

  {
    id: 2,
    title: "Junior React Developer",
    company: "Vrit Technologies",
    location: "Kathmandu",
    type: "Full-time",
    category: "Frontend",
    openings: 2,
    expiryDate: "28 Feb 2026",
    salary: "40,000 - 50,000/month",
    description: "Build reusable React components and improve UI features.",

    responsibilities: [
      "Develop React components",
      "Integrate APIs",
      "Fix bugs",
      "Participate in code reviews",
    ],
    requiredSkills: ["React", "JavaScript", "Git"],
    whatYouWillGain: [
      "Professional React experience",
      "Team collaboration",
      "Career growth",
    ],

    skills: ["React", "JavaScript"],
    companyLogo: vritTechLogo,
    jobImage: backImg,
  },

  {
    id: 3,
    title: "UI/UX Designer",
    company: "DesignHub",
    location: "Lalitpur",
    type: "Full-time",
    category: "Design",
    openings: 1,
    expiryDate: "15 Mar 2026",
    salary: "50,000 - 65,000/month",
    description: "Design clean and user-friendly web interfaces.",

    responsibilities: [
      "Create UI designs",
      "Prepare wireframes",
      "Collaborate with developers",
    ],
    requiredSkills: ["Figma", "UI/UX principles"],
    whatYouWillGain: [
      "Design portfolio",
      "Industry exposure",
      "Creative growth",
    ],

    skills: ["Figma", "UI Design"],
    companyLogo: designhubLogo,
    jobImage: backImg,
  },

  {
    id: 4,
    title: "Backend Developer",
    company: "CloudWorks",
    location: "Kathmandu",
    type: "Full-time",
    category: "Backend",
    openings: 2,
    expiryDate: "10 Mar 2026",
    salary: "55,000 - 70,000/month",
    description: "Develop APIs and backend services.",

    responsibilities: [
      "Build REST APIs",
      "Manage databases",
      "Optimize backend performance",
    ],
    requiredSkills: ["Node.js", "MongoDB"],
    whatYouWillGain: ["Backend expertise", "System architecture knowledge"],

    skills: ["Node.js", "MongoDB"],
    companyLogo: cloudworksLogo,
    jobImage: backImg,
  },

  {
    id: 5,
    title: "QA Tester",
    company: "TestLab",
    location: "Kathmandu",
    type: "Full-time",
    category: "Testing",
    openings: 2,
    expiryDate: "18 Mar 2026",
    salary: "35,000 - 45,000/month",
    description: "Test applications and report bugs.",

    responsibilities: [
      "Test applications",
      "Report bugs",
      "Prepare test cases",
    ],
    requiredSkills: ["Manual testing", "Attention to detail"],
    whatYouWillGain: ["QA experience", "Understanding of SDLC"],

    skills: ["Manual Testing", "QA"],
    companyLogo: testlabLogo,
    jobImage: backImg,
  },

  {
    id: 6,
    title: "Mobile App Developer",
    company: "AppNest",
    location: "Pokhara",
    type: "Full-time",
    category: "Mobile",
    openings: 1,
    expiryDate: "25 Mar 2026",
    salary: "50,000 - 65,000/month",
    description: "Develop mobile applications for Android and iOS.",

    responsibilities: [
      "Develop mobile apps",
      "Fix app bugs",
      "Optimize performance",
    ],
    requiredSkills: ["Flutter or React Native"],
    whatYouWillGain: ["Mobile development experience", "Live app projects"],

    skills: ["Flutter", "React Native"],
    companyLogo: appnestLogo,
    jobImage: backImg,
  },

  {
    id: 7,
    title: "Data Analyst",
    company: "InsightLabs",
    location: "Lalitpur",
    type: "Full-time",
    category: "Data",
    openings: 2,
    expiryDate: "30 Mar 2026",
    salary: "45,000 - 60,000/month",
    description: "Analyze data and generate reports.",

    responsibilities: [
      "Analyze datasets",
      "Prepare reports",
      "Support decision-making",
    ],
    requiredSkills: ["SQL", "Excel"],
    whatYouWillGain: ["Data analysis skills", "Business insights"],

    skills: ["SQL", "Excel"],
    companyLogo: insightlabsLogo,
    jobImage: backImg,
  },

  {
    id: 8,
    title: "Digital Marketing Intern",
    company: "Growthify",
    location: "Kathmandu",
    type: "Internship",
    category: "Marketing",
    openings: 4,
    expiryDate: "05 Mar 2026",
    salary: "12,000 - 18,000/month",
    description: "Assist in digital marketing campaigns.",

    responsibilities: [
      "Manage social media",
      "Support marketing campaigns",
      "SEO assistance",
    ],
    requiredSkills: ["Basic SEO", "Content writing"],
    whatYouWillGain: ["Marketing experience", "Campaign exposure"],

    skills: ["SEO", "Content"],
    companyLogo: growthifyLogo,
    jobImage: backImg,
  },

  {
    id: 9,
    title: "Full Stack Developer",
    company: "TechVerse",
    location: "Lalitpur",
    type: "Full-time",
    category: "Full Stack",
    openings: 2,
    expiryDate: "12 Mar 2026",
    salary: "60,000 - 80,000/month",
    description: "Work on frontend and backend features.",

    responsibilities: [
      "Develop frontend & backend",
      "Integrate APIs",
      "Maintain applications",
    ],
    requiredSkills: ["React", "Node.js"],
    whatYouWillGain: ["Full stack expertise", "End-to-end development skills"],

    skills: ["React", "Node.js"],
    companyLogo: techverseLogo,
    jobImage: backImg,
  },

  {
    id: 10,
    title: "Content Writer",
    company: "WriteNow",
    location: "Kathmandu",
    type: "Part-time",
    category: "Content",
    openings: 2,
    expiryDate: "22 Mar 2026",
    salary: "20,000 - 30,000/month",
    description: "Write blogs and marketing content.",

    responsibilities: ["Write blogs", "Edit content", "SEO optimization"],
    requiredSkills: ["Writing", "SEO basics"],
    whatYouWillGain: ["Content portfolio", "Flexible work"],

    skills: ["Writing", "SEO"],
    companyLogo: writenowLogo,
    jobImage: backImg,
  },

  {
    id: 11,
    title: "HR Intern",
    company: "PeopleFirst",
    location: "Kathmandu",
    type: "Internship",
    category: "HR",
    openings: 1,
    expiryDate: "18 Feb 2026",
    salary: "10,000 - 15,000/month",
    description: "Assist HR team in recruitment tasks.",

    responsibilities: [
      "Support recruitment",
      "Maintain records",
      "Coordinate interviews",
    ],
    requiredSkills: ["Communication", "MS Office"],
    whatYouWillGain: ["HR experience", "Recruitment process knowledge"],

    skills: ["Communication"],
    companyLogo: peoplefirstLogo,
    jobImage: backImg,
  },

  {
    id: 12,
    title: "DevOps Engineer",
    company: "DeployNow",
    location: "Kathmandu",
    type: "Full-time",
    category: "DevOps",
    openings: 1,
    expiryDate: "02 Apr 2026",
    description: "Manage deployments and cloud infrastructure.",

    responsibilities: [
      "Manage deployments",
      "Monitor servers",
      "Maintain cloud infrastructure",
    ],
    requiredSkills: ["AWS", "Docker"],
    whatYouWillGain: ["Cloud experience", "DevOps practices"],

    skills: ["AWS", "Docker"],
    companyLogo: deployNowLogo,
    jobImage: backImg,
  },

  {
    id: 14,
    title: "Graphic Designer",
    company: "PixelCraft",
    location: "Kathmandu",
    type: "Full-time",
    category: "Design",
    openings: 2,
    expiryDate: "08 Apr 2026",
    description: "Create visual assets and designs.",

    responsibilities: ["Create graphics", "Design marketing assets"],
    requiredSkills: ["Photoshop", "Illustrator"],
    whatYouWillGain: ["Creative portfolio", "Design experience"],

    skills: ["Photoshop", "Illustrator"],
    companyLogo: pixelcraftLogo,
    jobImage: backImg,
  },

  {
    id: 17,
    title: "HR Intern",
    company: "TalentBridge",
    location: "Lalitpur",
    type: "Internship",
    category: "HR",
    openings: 1,
    expiryDate: "10 Mar 2026",
    description: "Assist HR team with hiring and employee records.",

    responsibilities: ["Assist hiring process", "Maintain employee records"],
    requiredSkills: ["MS Office", "Communication"],
    whatYouWillGain: ["Practical HR exposure", "Professional experience"],

    skills: ["MS Office", "Communication"],
    companyLogo: talentBridgeLogo,
    jobImage: backImg,
  },
];
export default jobs;
