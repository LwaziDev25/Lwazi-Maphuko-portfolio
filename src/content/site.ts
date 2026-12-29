import accessReview from "@/assets/access-review.jpg";
import dnsHunt from "@/assets/dns-hunt.jpg";
import labNotebook from "@/assets/lab-notebook.jpg";
import savingsGroup from "@/assets/savings-group.jpg";

export const site = {
  firstName: "Lwazi",
  fullName: "Lwazi Maphuko",
  role: "aspiring SOC and IAM analyst",
  location: "Cape Town, South Africa",
  email: "nicholasmtha42@gmail.com",
  linkedin: "https://www.linkedin.com/in/lwazi-maphuko-810136324",
  github: "https://github.com/LwaziDev25",
  cv: "/downloads/Lwazi-Maphuko-CV.pdf",
};

export const mailto = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export const certifications = {
  earned: [
    "CompTIA Security+",
    "Cisco CCNA",
    "Microsoft Security, Compliance and Identity Fundamentals (SC-900)",
    "Microsoft Azure Fundamentals (AZ-900)",
    "ISO/IEC 27701:2025 Lead Auditor",
    "Cisco Linux Administrator",
  ],
  studying: ["CompTIA CySA+", "Microsoft SC-200", "Microsoft AZ-500"],
};

export const skills = [
  {
    title: "Watching for trouble",
    text: "Looking into alerts and logs, and working out what is odd and what is just Tuesday.",
    tools: ["Alert triage", "Log analysis", "MITRE ATT&CK", "Wireshark and Nmap"],
  },
  {
    title: "Checking who gets in",
    text: "Matching accounts to real people, and spotting access that should have ended.",
    tools: ["User access reviews", "Role-based access", "Active Directory", "Microsoft Entra ID"],
  },
  {
    title: "Helping people through it",
    text: "Staying calm with a worried caller, and leaving notes that others can follow.",
    tools: ["ServiceNow", "Clear documentation", "Training and coaching", "Escalation"],
  },
];

export interface Job {
  title: string;
  place: string;
  dates: string;
  points: string[];
}

export const jobs: Job[] = [
  {
    title: "Work Integrated Learning",
    place: "Solvica",
    dates: "Nov 2026 to now",
    points: ["Workplace learning placement in Cape Town."],
  },
  {
    title: "Operational Trainer",
    place: "EXL",
    dates: "Feb 2025 to now",
    points: [
      "Trained and onboarded five groups of new agents.",
      "Turn complex systems into step-by-step guides and workflow diagrams.",
      "Work with team leads on how ready each learner is for the job.",
    ],
  },
  {
    title: "Customer Service Representative",
    place: "EXL",
    dates: "Feb 2024 to Feb 2025",
    points: [
      "First point of contact for customers in a busy contact centre.",
      "Gathered the right details to find a problem, then resolved it.",
    ],
  },
  {
    title: "Tutor",
    place: "MTE Academy",
    dates: "Feb 2024 to Nov 2025",
    points: ["Taught learners from Foundation Phase upwards."],
  },
  {
    title: "Pharmacy Assistant",
    place: "Immploy Recruitment Agency",
    dates: "Jun 2023 to Nov 2023",
    points: ["Supported dispensing and patient care, where small mistakes matter."],
  },
  {
    title: "Seasonal Tutor",
    place: "AmaQhawe ngeMfundo",
    dates: "Mar 2020 to Nov 2022",
    points: ["Made difficult ideas simpler for all kinds of learners."],
  },
];

export const education = [
  {
    title: "Cybersecurity Analyst, NQF Level 5",
    place: "CTU Training Solutions",
    dates: "2026",
    detail: "Grade: 83.5",
  },
  {
    title: "Matric",
    place: "Kwamfundo High School",
    dates: "2015 to 2019",
    detail: "",
  },
];

export interface Project {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  note: string;
  image: string;
  alt: string;
  tools: string[];
  situation: string;
  did: string[];
  careful: string;
  status: string;
  link: string;
}

export const projects: Project[] = [
  {
    slug: "access-review",
    title: "Who still has a key?",
    kind: "Access review, Torodo internship",
    summary:
      "A quarterly check of who can sign in at a fictional coach company, and who no longer should.",
    note: "One account was used a week after its owner left.",
    image: accessReview,
    alt: "Paper collage of a door, keys and staff badges, one of them crossed out",
    tools: ["Access policy", "HR records", "Directory exports", "Evidence reporting"],
    situation:
      "The company has about 210 staff, plus contractors who come and go. Every quarter someone must check its accounts against HR records. The company and its data are fictional, created for the exercise.",
    did: [
      "Found two people who had left but whose accounts were still switched on.",
      "Flagged a sign-in made after one of them had left, and recommended escalating it straight away and keeping the logs.",
      "Found three contractors past their end date, and confirmed that one still had a working account.",
      "Listed five accounts with no employee number, so an owner could be traced for each.",
    ],
    careful:
      "The second leaver's last sign-in was on their final working day. That looks alarming in a list, but it doesn't prove they came back, so I marked it for checking instead of calling it a breach.",
    status:
      "The report covers the staff directory, the leavers and the contractors. Six possibly dormant accounts and four service accounts are listed for follow-up with their owners.",
    link: "https://github.com/LwaziDev25/Torodo-Internship",
  },
  {
    slug: "dns-threat-hunt",
    title: "A needle in 120,664 records",
    kind: "Threat hunt, Torodo internship",
    summary: "Searching a fictional company's DNS logs for a device talking to the wrong place.",
    note: "Still hunting.",
    image: dnsHunt,
    alt: "Paper collage of a magnifying glass over rows of dots, with one red dot",
    tools: ["Python", "PowerShell", "DNS logs", "VS Code"],
    situation:
      "Two sites kept their DNS logs in two different formats. The task is to separate everyday traffic from anything suspicious, then explain one finding clearly enough for someone to act on it.",
    did: [
      "Wrote a Python script that reads both formats and counts 120,664 valid records.",
      "Ranked the busiest devices and the most requested domains.",
      "Handled broken records separately, so three bad lines didn't stop the count or disappear unnoticed.",
      "Compared what I saw with the company's list of known services.",
    ],
    careful:
      "Some requests had long, random-looking names, which can be a warning sign. The company's own list showed that they matched normal antivirus lookups. Strange is a reason to look closer, and it isn't proof.",
    status:
      "This is an interim report and no malicious domain has been confirmed. Next comes filtering out the known services and checking the time zones before comparing the two sites.",
    link: "https://github.com/LwaziDev25/Torodo-Internship",
  },
  {
    slug: "security-lab-notebook",
    title: "My security lab notebook",
    kind: "CompTIA CySA+ labs",
    summary: "Notes from the hands-on labs I'm working through on the way to CySA+.",
    note: "Learning in the open.",
    image: labNotebook,
    alt: "Paper collage of a notebook with a firewall, a shield and connected computers",
    tools: ["Wireshark", "Nmap", "pfSense", "Kali Linux", "Linux and Windows"],
    situation:
      "I'm studying for CompTIA CySA+ and wanted more than a pass mark at the end. Writing up each lab shows me quickly what I understood and what I only followed.",
    did: [
      "Network discovery and packet analysis.",
      "Vulnerability scanning and host hardening.",
      "Working with log data, access lists and firewalls.",
      "Memory and digital forensics.",
    ],
    careful:
      "The write-ups say when something is a concept from the course and when it is a result I can show. I did the labs myself, and used AI to help organise the notes.",
    status: "In progress. I add to the notebook as I work towards the exam.",
    link: "https://github.com/LwaziDev25/Cysa-labs-from-NDG",
  },
  {
    slug: "savings-group-tracker",
    title: "Whose turn is the pot?",
    kind: "Small JavaScript program",
    summary: "Keeps a rotating savings group honest: who has paid, and who gets paid next.",
    note: "Rules matter when it's other people's money.",
    image: savingsGroup,
    alt: "Paper collage of hands around a shared savings pot",
    tools: ["JavaScript", "Node.js", "Automated tests"],
    situation:
      "In a susu, everyone pays in a fixed amount each week and one member takes the whole pot. It runs on trust, so the record has to be right.",
    did: [
      "Adds members and records full or partial payments.",
      "Pays the pot to each member in the order they joined.",
      "Refuses payments for the wrong week, and stops when everyone has had a turn.",
    ],
    careful:
      "Money is stored in whole pesewas, so rounding can't quietly lose anyone's change. The tests check exact amounts and bad input.",
    status: "It works as a small command-line program. Records last only while it is running.",
    link: "https://github.com/LwaziDev25/susu-",
  },
];
