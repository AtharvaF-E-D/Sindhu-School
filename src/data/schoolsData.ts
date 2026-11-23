import khubchandCentralImg from "../assets/schools/khubchand-central-public-school.png";
import gajananHighImg from "../assets/schools/gajanan-maharaj-high-school.png";
import kcPharmacyImg from "../assets/schools/kc-bajaj-pharmacy-college.png";
import mgHighSchoolImg from "../assets/schools/mg-high-school-assembly.png";
import mgEnglishPrimaryImg from "../assets/schools/mg-english-primary-high-school.png";
import mgKindergartenImg from "../assets/schools/mg-kindergarten.png";
import khubchandJuniorImg from "../assets/schools/khubchand-junior-college.png";
import chirayuEducationImg from "../assets/schools/chirayu-education-college.png";
import onkarlalHighImg from "../assets/schools/onkarlal-sindhu-high-school.png";
import mgHindiPrimaryImg from "../assets/schools/mg-hindi-primary-school.png";

// Additional campus imagery for detail galleries
import khubchandThumb from "../assets/campus-khubchand.jpg";
import gajananThumb from "../assets/campus-gajanan.jpg";
import pharmacyThumb from "../assets/campus-pharmacy.jpg";

// Real school events & campus photos for Figma detail pages
import eventRakhiImg from "../assets/events/event-rakhi.jpg";
import eventPtmImg from "../assets/events/event-ptm.jpg";
import eventInvestitureImg from "../assets/events/event-investiture.jpg";
import awardsAartiImg from "../assets/why-choose-ses/12-awards-aarti.jpg";
import individualizedNccImg from "../assets/why-choose-ses/08-individualized-ncc.jpg";
import computerLabImg from "../assets/why-choose-ses/03-facilities-computer-lab.jpg";
import fencingImg from "../assets/why-choose-ses/01-holistic-fencing.jpg";
import footballImg from "../assets/why-choose-ses/05-cocurricular-football.jpg";
import facultyCeremonyImg from "../assets/why-choose-ses/02-faculty-ceremony.jpg";


export interface AcademicStream {
  title: string;
  description: string;
  subjects: string[];
}

export interface FacilityItem {
  iconName: "book" | "laptop" | "flask" | "trophy" | "shield" | "bus" | "music" | "heart";
  title: string;
  description: string;
}

export interface PrincipalQuote {
  name: string;
  title: string;
  message: string;
}

export interface KeyStat {
  label: string;
  value: string;
  helper?: string;
}

export interface AdmissionStep {
  step: number;
  title: string;
  description: string;
}


export interface FigmaFeature {
  title: string;
  description: string;
  badge?: string;
  date?: string;
  tag?: string;
  iconType?: "app" | "staff" | "security" | "auditorium" | "health" | "sports" | "culture" | "government" | "tech";
}

export interface FigmaEventCard {
  title: string;
  description: string;
  date?: string;
  image: string;
  badge?: string;
}

export interface FigmaTestimonial {
  name: string;
  date: string;
  quote: string;
}

export interface FigmaPillar {
  title: string;
  description: string;
}

export interface FigmaActivity {
  title: string;
  description: string;
}

export interface SchoolDetail {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  category: string;
  board: string;
  affiliationNo?: string;
  established: string;
  grades: string;
  medium: string;
  timing: string;
  location: string;
  address: string;
  phone: string;
  email: string;
  image: string;
  galleryImages: string[];
  about: string[];
  vision: string;
  mission: string;
  principal: PrincipalQuote;
  stats: KeyStat[];
  academicStreams: AcademicStream[];
  facilities: FacilityItem[];
  highlights: string[];
  extracurricular: { category: string; items: string[] }[];
  admissionSteps: AdmissionStep[];
  documentsRequired: string[];
  figmaHeadline?: string;
  figmaSubtext?: string;
  figmaAboutHeadline?: string;
  figmaAboutParagraphs?: string[];
  figmaFeatures?: FigmaFeature[];
  figmaEventCards?: FigmaEventCard[];
  figmaGallery?: string[];
  figmaPillars?: FigmaPillar[];
  figmaActivities?: FigmaActivity[];
  figmaTestimonials?: FigmaTestimonial[];

}


export const defaultFigmaFeatures: FigmaFeature[] = [
  {
    title: "School Protection App",
    iconType: "app",
    description:
      "Children’s Security is the foremost priority when it comes to our school. School has introduced kids Protection App which enables parents to keep real time watch of their kids. This App sends the notification of kids present absentee along with their home work to parents on daily basis."
  },
  {
    title: "Experienced and Efficient Staff",
    iconType: "staff",
    description:
      "The biggest headlines school is the quality staff. It boasts of teachers having teaching experience of over 20 years. The gems of this school are shining as chief Moderators, Moderators, Resource Persons, trainees of various subjects."
  },
  {
    title: "Vigilance Security",
    iconType: "security",
    badge: "Active Campus Safety",
    description:
      "Student security is our top most priority. To achieve this school has installed CCTV cameras which covers every book and corners of the school."
  },
  {
    title: "State of the Art",
    iconType: "auditorium",
    description:
      "Auditorium on School is adorned with one of the best auditoriums ultra modern auditorium has sitting capacity of 1600 persons. It is well equipped with thundering sound system."
  }
];

export const defaultFigmaEventCards: FigmaEventCard[] = [
  {
    title: "On 14th September 2024, parents and students performed Ganesha Aarti.",
    date: "14th September 2024",
    image: awardsAartiImg,
    badge: "Cultural Celebration",
    description:
      "They all wore traditional attire to adorn the Ganesha Aarti. Followed by Aarti there was HASYA KAVI SAMMELAN. The program was a huge success. Each participant’s presentation was a treat for the ears. Everyone enjoyed it. The cynosure of the show was the Presence of Miss. Dimpi Bajaj madam. (Principal) Mahatma Gandhi Centennial Sindhu High School. Winners were rewarded with cash prizes. Overall, the program was a huge success."
  },
  {
    title: "Address to the girls by police staff regarding personal safety and social awareness on 28th August 2024.",
    date: "28th August 2024",
    image: eventPtmImg,
    badge: "Safety & Empowerment",
    description:
      "Empowerment Through Awareness: Educating young women about personal safety, legal rights, and the resources available to them in case of any threats or emergencies. Promoting Confidence: Encouraging girls to speak out against harassment or abuse and equipping them with tools to build self-confidence in difficult situations."
  },
  {
    title: "🏆HAT-TRICK OF SUCCESS🏆",
    date: "CATC-615 Annual Camp",
    image: individualizedNccImg,
    badge: "NCC Honors",
    description:
      "The NCC Airwing troop of MGCS High School made history by clinching the “Best in Drill and Best Troop” awards for three consecutive annual training camps! Our cadets shone brightly, winning 20 medals across 6 events, and securing three trophies at CATC-615. Special mentions go to Cadet Naitik Jambhulkar for his Gold in the Quiz competition, Cadets Sejal Bawangad and Arushi Angalwar for their Gold and Silver in cross-country running, and Cadets Anushree Karmore and Swara Bokde for their Gold in the team drawing competition."
  }
];

export const defaultFigmaGallery: string[] = [
  eventRakhiImg,
  eventPtmImg,
  eventInvestitureImg,
  awardsAartiImg,
  individualizedNccImg,
  computerLabImg
];

export const schoolsDatabase: Record<string, SchoolDetail> = {
  "khubchand-central": {
    id: "khubchand-central",
    figmaHeadline: "Khubchand Bajaj Central Public School",
    figmaSubtext: "Our school provides dynamic environment that empowers students to new heights.",
    figmaAboutHeadline: "Unleash students possibilities with us",
    figmaAboutParagraphs: [
      "Khubchand Bajaj Central Public School stands as the crown jewel of Sindhu Education Society's school network, recognized across Vidarbha for rigorous academics, visionary digital pedagogy, and character-first values.",
      "Rooted in the timeless philanthropic legacy of Late Shri Khubchand Bajaj, the campus blends traditional Indian moral grounding with cutting-edge 21st-century experiential learning, nurturing independent thinkers who excel at national competitive benchmarks.",
      "The institution features smart interactive digital classrooms, advanced STEM & AI laboratories, Olympic-grade sports amenities, and a dedicated career counseling cell guiding students toward premier national institutions including IITs, AIIMS, and IIMs."
    ],
    figmaFeatures: defaultFigmaFeatures,
    figmaEventCards: defaultFigmaEventCards,
    figmaGallery: defaultFigmaGallery,
    name: "Khubchand Bajaj Central Public School",
    shortName: "KBCPS Nagpur",
    tagline: "Empowering 21st-Century Leaders through CBSE Excellence & STEM Innovation",
    category: "CBSE National Curriculum School",
    board: "Central Board of Secondary Education (CBSE, New Delhi)",
    affiliationNo: "CBSE Affiliation No. 1130XXX",
    established: "1998",
    grades: "Nursery to Grade XII (Science, Commerce & Humanities)",
    medium: "English Medium",
    timing: "8:00 AM – 2:30 PM (Mon to Fri), 8:00 AM – 12:30 PM (Sat)",
    location: "Jaripatka, North Nagpur",
    address: "Sindhu Education Society Complex, K.C. Bajaj Marg, Jaripatka, Nagpur, Maharashtra 440014",
    phone: "+91 712 264 0000 / +91 98220 00000",
    email: "kbcps.nagpur@sindhueducation.org",
    image: khubchandCentralImg,
    galleryImages: [khubchandCentralImg, khubchandThumb, mgHighSchoolImg],
    about: [
      "Khubchand Bajaj Central Public School stands as the crown jewel of Sindhu Education Society's school network, recognized across Vidarbha for rigorous academics, visionary digital pedagogy, and character-first values.",
      "Rooted in the timeless philanthropic legacy of Late Shri Khubchand Bajaj, the campus blends traditional Indian moral grounding with cutting-edge 21st-century experiential learning, nurturing independent thinkers who excel at national competitive benchmarks.",
      "The institution features smart interactive digital classrooms, advanced STEM & AI laboratories, Olympic-grade sports amenities, and a dedicated career counseling cell guiding students toward premier national institutions including IITs, AIIMS, and IIMs."
    ],
    vision: "To cultivate intellectually confident, empathetic, and future-ready global citizens equipped with technological acumen and unwavering ethical integrity.",
    mission: "Provide transformative, child-centric CBSE education fostering critical reasoning, scientific curiosity, artistic expression, and leadership through community impact.",
    principal: {
      name: "Dr. S. K. Mukherjee",
      title: "Principal & Academic Director",
      message: "At Khubchand Bajaj Central Public School, every child is encouraged to discover their unique genius. We do not merely teach textbooks; we ignite curiosity, build resilience, and shape compassionate leaders who make a tangible difference in society."
    },
    stats: [
      { label: "CBSE Pass Rate", value: "100%", helper: "Consistent 10-year track record" },
      { label: "Smart Classrooms", value: "45+", helper: "Interactive 4K Digital Panels" },
      { label: "Student-Teacher Ratio", value: "22:1", helper: "Individualized attention" },
      { label: "Campus Extent", value: "3.5 Acres", helper: "Playground & Sports Complex" }
    ],
    academicStreams: [
      {
        title: "Foundational & Primary Stage (Nursery to Grade V)",
        description: "Activity-driven learning aligned with NEP 2020 focusing on phonetics, foundational literacy, sensory exploration, and joy-filled arithmetic.",
        subjects: ["English Language Arts", "Mathematics & Logic", "Environmental Studies (EVS)", "Second Language (Hindi/Marathi)", "Visual Arts & Music", "Physical Education"]
      },
      {
        title: "Middle & Secondary Stage (Grade VI to X)",
        description: "Structured NCERT curriculum with laboratory-based science explorations, analytical math problem solving, and social science inquiry.",
        subjects: ["Advanced Mathematics", "Science (Physics, Chemistry, Biology)", "Social Sciences (History, Civics, Geography)", "Languages (English, Hindi, Sanskrit)", "Information Technology & Coding", "Skill Subjects"]
      },
      {
        title: "Senior Secondary (Grade XI & XII)",
        description: "Specialized streams with integrated foundation coaching for JEE, NEET, CUET, CA Foundation, and Design entrances.",
        subjects: ["Science: Physics, Chemistry, Math/Biology, Comp. Sci.", "Commerce: Accountancy, Business Studies, Economics, Applied Math", "Humanities: Psychology, Political Science, Economics, History"]
      }
    ],
    facilities: [
      {
        iconName: "laptop",
        title: "Smart 4K Interactive Classrooms",
        description: "Digitally empowered learning environments with audio-visual smartboards, cloud learning materials, and simulation software."
      },
      {
        iconName: "flask",
        title: "STEM & Robotics Innovation Center",
        description: "Dedicated hands-on laboratories equipped with IoT microcontrollers, 3D printers, sensor kits, and coding workstations."
      },
      {
        iconName: "flask",
        title: "Composite Science Laboratories",
        description: "Fully certified Physics, Chemistry, and Biology laboratories equipped with modern spectrometers and high-precision apparatus."
      },
      {
        iconName: "book",
        title: "Central Digital Library & Reading Hall",
        description: "Housing over 18,000 volumes, international educational journals, Kindles, and access to national digital repository memberships."
      },
      {
        iconName: "trophy",
        title: "Multisport Athletic Complex",
        description: "Expansive outdoor playfield for Cricket, Football, 200m track, plus synthetic surface Basketball and Badminton courts."
      },
      {
        iconName: "shield",
        title: "Comprehensive Campus Safety & Health",
        description: "24/7 CCTV surveillance across all corridors, infirmary with full-time nurse, GPS-enabled fleet, and fire-safety compliance."
      }
    ],
    highlights: [
      "Ranked among North Nagpur's Top 3 CBSE Institutions",
      "National Science Olympiad (NSO) and Mathematics Olympiad gold medalists",
      "Active Model United Nations (MUN) and Youth Parliament Delegations",
      "Regular Career Counseling Sessions by Alumni from IITs and Top Universities",
      "Inclusive education center supporting diverse learning requirements"
    ],
    extracurricular: [
      {
        category: "Sports & Athletics",
        items: ["Cricket Academy", "Football League", "Basketball Coaching", "Table Tennis", "Chess Club", "Yoga & Karate"]
      },
      {
        category: "Creative & Performing Arts",
        items: ["Classical & Contemporary Dance", "Indian & Western Vocal Music", "Dramatics Club", "Fine Arts & Clay Modeling"]
      },
      {
        category: "Clubs & Social Leadership",
        items: ["Eco-Warriors Club", "Robotics & AI Guild", "Literary & Debate Society", "Rotary Interact Club"]
      }
    ],
    admissionSteps: [
      { step: 1, title: "Online Registration & Enquiry", description: "Submit the candidate details and preferred grade via our online portal or campus front office." },
      { step: 2, title: "Campus Tour & Interactive Session", description: "Parents and students visit the campus to explore facilities and interact with academic coordinators." },
      { step: 3, title: "Application Submission & Verification", description: "Furnish required documents including birth certificate, past academic records, and identification proofs." },
      { step: 4, title: "Admission Confirmation & Onboarding", description: "Complete fee formalities, receive welcome kit, student ID, curriculum books, and uniform guidelines." }
    ],
    documentsRequired: [
      "Official Birth Certificate (issued by Municipal Corporation / Gram Panchayat)",
      "Original Transfer Certificate (TC) counter-signed by competent educational authority",
      "Report Card / Marksheet of the preceding academic standard",
      "Aadhaar Card copies of student and both parents/guardians",
      "4 recent passport-size photographs of the student",
      "Caste Certificate (if applying under reserved / quota categories)"
    ]
  },

  "gajanan-high": {
    id: "gajanan-high",
    figmaHeadline: "Shri Gajanan Maharaj high-school",
    figmaSubtext: "Our school provides dynamic environment that empowers students to new heights.",
    figmaAboutHeadline: "Unleash students possibilities with us",
    figmaAboutParagraphs: [
      "Shri Gajanan Maharaj high-school, Bhorgad, Taluka -catholic, run bay sondhu education Society, Jaripatka Nagpur, Was established in the year 1991 and is affiliated to maharashtra state board of secondary education, Pune. The school attracts students from all nearby villages because of its highly equipped campus, emphasis and ensures steady involvement of its students through constant, formal & informal interactions which has enabled the school to secure 3rd position in mukhyamantri majhi Shala sunder Shala, at Taluka level in the year 2023-24 and secured 2nd Position in mukhyamantri majhi shala sunder shala, at Taluka level in the year 2024-25.",
      "The school is enriched with well qualified and experienced teachers. Apart from standing out in academics, school regularly organizes co-curricular & extra-curricular activities to impart necessary training through project model exhibition, Competitions, workshops, sports and games."
    ],
    figmaFeatures: defaultFigmaFeatures,
    figmaEventCards: defaultFigmaEventCards,
    figmaGallery: defaultFigmaGallery,
    name: "Shri Gajanan Maharaj High School",
    shortName: "Gajanan High School Borgad",
    tagline: "Tradition of Academic Discipline, State Board Merit & Character Building",
    category: "Secondary High School (State Board SSC)",
    board: "Maharashtra State Board of Secondary and Higher Secondary Education (SSC)",
    affiliationNo: "State Board Code: 06.01.XXX",
    established: "1974",
    grades: "Grade V to Grade X",
    medium: "English & Semi-English / Marathi Medium",
    timing: "10:30 AM – 5:00 PM (Monday to Saturday)",
    location: "Borgad, Katol Road, Nagpur",
    address: "Borgad Campus, Near Katol Road Octroi Naka, Nagpur, Maharashtra 440013",
    phone: "+91 712 258 1234 / +91 94221 44556",
    email: "gajanan.school@sindhueducation.org",
    image: gajananHighImg,
    galleryImages: [gajananHighImg, gajananThumb, mgHighSchoolImg],
    about: [
      "Set amidst a serene green campus in Borgad along Katol Road, Shri Gajanan Maharaj High School has for five decades served as a beacon of disciplined secondary education for thousands of aspiring students.",
      "The school is widely celebrated for its high board pass percentages, rigorous teacher-guided daily revision modules, and an educational environment free from urban noise and distraction.",
      "Here, academic diligence goes hand in hand with outdoor physical fitness, Scouts & Guides, cultural festivals, and community service initiatives that instill lifelong moral values."
    ],
    vision: "To empower every student with strong academic fundamentals, self-reliance, and patriotic dedication to community welfare.",
    mission: "Deliver accessible, high-standard secondary schooling fostering Marathi, Hindi, and English linguistic proficiency, scientific problem-solving, and athletic grit.",
    principal: {
      name: "Shri R. N. Deshmukh",
      title: "Headmaster & Senior Educator",
      message: "Education at Shri Gajanan Maharaj High School is built on the pillars of discipline, regular study habits, and personal integrity. We take pride in mentoring every student to achieve their full academic potential."
    },
    stats: [
      { label: "SSC Board Results", value: "98.5%", helper: "Consistent board distinction" },
      { label: "Years of Heritage", value: "50+ Years", helper: "Serving since 1974" },
      { label: "Outdoor Sports Field", value: "2 Acres", helper: "Cricket, Kho-Kho & Athletics" },
      { label: "Alumni Network", value: "12,000+", helper: "Officers, Doctors, Teachers" }
    ],
    academicStreams: [
      {
        title: "Secondary School (Grade V to VII - Upper Primary)",
        description: "Building bedrock competence in arithmetic, fundamental sciences, environmental consciousness, and multilingual fluency.",
        subjects: ["Languages: English, Marathi, Hindi", "General Mathematics", "General Science", "Social Sciences", "Art & Work Experience"]
      },
      {
        title: "High School (Grade VIII to X - SSC Board Preparation)",
        description: "Intensive syllabus coverage, weekly testing series, special remedial batches, and practical lab assignments preparing pupils for the Maharashtra SSC Board examination.",
        subjects: ["Algebra & Geometry", "Science & Technology (Part 1 & 2)", "History, Civics & Geography", "English First/Third Language", "Information Technology", "Physical & Health Education"]
      }
    ],
    facilities: [
      {
        iconName: "trophy",
        title: "Lush Green Outdoor Sports Grounds",
        description: "Dedicated grounds for traditional Indian games like Kabaddi, Kho-Kho, as well as Cricket, Volley Ball, and Athletics track."
      },
      {
        iconName: "flask",
        title: "Practical Science Laboratory",
        description: "Well-equipped science experimentation lab featuring optical benches, chemical reagents, and biological specimens."
      },
      {
        iconName: "laptop",
        title: "Computer Education Lab",
        description: "Modern network of desktop PCs with broadband connectivity teaching MS Office, basic programming, and internet research."
      },
      {
        iconName: "book",
        title: "Reading Room & Library",
        description: "Rich collection of regional literature, encyclopedias, reference books, and competitive exam guides."
      },
      {
        iconName: "shield",
        title: "Scouts & Guides Unit",
        description: "State-recognized Scouts & Guides battalion instilling self-discipline, survival skills, emergency rescue, and civic service."
      }
    ],
    highlights: [
      "Ranked among the top government-aided secondary schools in Nagpur Rural",
      "Regular divisional championship trophies in Kho-Kho and Athletics",
      "Special free remedial coaching for board exam aspirants",
      "Scholarship support and free uniform distribution for meritorious scholars"
    ],
    extracurricular: [
      {
        category: "Traditional & Team Sports",
        items: ["Kho-Kho", "Kabaddi", "Cricket", "Volleyball", "Long Jump & Sprinting"]
      },
      {
        category: "Cultural & Heritage",
        items: ["Annual Gathering", "Shivaji Maharaj Jayanti Celebrations", "Debate & Elocution", "Rangoli & Clay Sculpture"]
      }
    ],
    admissionSteps: [
      { step: 1, title: "Admission Enquiry & Application Form", description: "Collect the official admission brochure from the school administrative office." },
      { step: 2, title: "Academic Document Submission", description: "Submit previous school TC, progress report, and category documentation." },
      { step: 3, title: "Teacher-Parent Counseling Session", description: "Brief orientation on medium selection (Semi-English vs Marathi) and curriculum pathway." },
      { step: 4, title: "Enrollment & Book Kit Distribution", description: "Enrollment in the state government Saral Portal and collection of study materials." }
    ],
    documentsRequired: [
      "Original School Leaving Certificate (SLC / TC) from previous recognized school",
      "Previous Class Annual Progress Report / Marksheet",
      "Student Aadhaar Card copy & Parent ID Proof",
      "Caste Certificate & Income Certificate (for government concession benefits)",
      "3 passport-size color photographs"
    ]
  },

  "kc-pharmacy": {
    id: "kc-pharmacy",
    name: "K.C. Bajaj College of Pharmacy & Research",
    shortName: "KC Bajaj Pharmacy",
    tagline: "Pioneering Healthcare Innovation, Pharmaceutical Research & Clinical Excellence",
    category: "Professional Higher Education (Pharmacy)",
    board: "PCI, AICTE Approved • Affiliated to MSBTE & RTMNU",
    affiliationNo: "PCI Institute Code: 142X | DTE Code: 41XX",
    established: "2006",
    grades: "D.Pharm (Diploma) & B.Pharm (Degree) Programs",
    medium: "English Medium",
    timing: "9:00 AM – 5:00 PM (Monday to Saturday)",
    location: "Jaripatka, North Nagpur",
    address: "Sindhu Education Complex, K.C. Bajaj Marg, Near Ring Road, Jaripatka, Nagpur, Maharashtra 440014",
    phone: "+91 712 265 8899 / +91 98231 77889",
    email: "principal.pharmacy@sindhueducation.org",
    image: kcPharmacyImg,
    galleryImages: [kcPharmacyImg, pharmacyThumb, khubchandCentralImg],
    about: [
      "K.C. Bajaj College of Pharmacy & Research is one of Central India's premier pharmaceutical education centers, approved by the Pharmacy Council of India (PCI), New Delhi, AICTE, and the Directorate of Technical Education (DTE), Maharashtra.",
      "The college prepares future healthcare champions with rigorous clinical knowledge, pharmaceutical manufacturing mastery, and innovative drug discovery methods in partnership with hospital networks and multinational pharma corporations.",
      "Equipped with advanced HPLC instrumentation, pharmacology animal simulation rooms, sterile formulation chambers, and a sprawling medicinal herbal garden, our graduates consistently secure placements in leading firms and admissions in top master's institutions."
    ],
    vision: "To be recognized nationally as a hub of excellence in pharmaceutical sciences, healthcare research, and ethical professional practice.",
    mission: "Provide state-of-the-art laboratory education, foster research that addresses community healthcare challenges, and produce industry-ready pharmacists.",
    principal: {
      name: "Dr. A. V. Chandak",
      title: "Principal & Professor of Pharmaceutics",
      message: "The pharmaceutical sector is the lifeline of modern medicine. At K.C. Bajaj College of Pharmacy, we combine scientific rigor with ethical clinical responsibility, preparing pharmacists who uphold the highest global standards."
    },
    stats: [
      { label: "Campus Placement Rate", value: "92%", helper: "Top pharma corporations" },
      { label: "Specialized Labs", value: "14+", helper: "HPLC, UV-Vis, Machine Room" },
      { label: "Industry MoUs", value: "18+", helper: "Hospital & Pharma tie-ups" },
      { label: "Published Patents & Papers", value: "65+", helper: "In Scopus / SCI journals" }
    ],
    academicStreams: [
      {
        title: "Diploma in Pharmacy (D.Pharm - 2 Years)",
        description: "PCI-approved vocational technical program covering pharmacy practice, dispensing, pharmacology basics, and community chemist enterprise.",
        subjects: ["Pharmaceutics", "Pharmaceutical Chemistry", "Pharmacognosy", "Human Anatomy & Physiology", "Pharmacology & Toxicology", "Hospital & Clinical Pharmacy"]
      },
      {
        title: "Bachelor of Pharmacy (B.Pharm - 4 Years / 8 Semesters)",
        description: "Comprehensive degree affiliated with RTMNU and PCI, developing deep capabilities in drug design, formulation development, quality assurance, and regulatory affairs.",
        subjects: ["Pharmaceutical Organic & Inorganic Chemistry", "Industrial Pharmacy", "Medicinal Chemistry", "Instrumental Methods of Analysis", "Biopharmaceutics & Pharmacokinetics", "Novel Drug Delivery Systems"]
      }
    ],
    facilities: [
      {
        iconName: "flask",
        title: "Industrial Machine Room & Pilot Plant",
        description: "Rotary tablet press, dissolution testers, capsule fillers, and coating pans replicating real-world manufacturing plants."
      },
      {
        iconName: "flask",
        title: "Central Instrumentation Facility (CIF)",
        description: "Equipped with Shimadzu HPLC, UV-Visible Spectrophotometers, Brookfield Viscometer, and flame photometers."
      },
      {
        iconName: "heart",
        title: "Pharmacology & Human Physiology Lab",
        description: "Digital organ bath systems, computerized simulation software, and anatomical models for clinical studies."
      },
      {
        iconName: "book",
        title: "Pharmaceutical Digital Library",
        description: "Extensive repository of Indian Pharmacopoeia (IP), British Pharmacopoeia (BP), USP, ScienceDirect journals, and DelNet databases."
      },
      {
        iconName: "shield",
        title: "Botanical Medicinal Herbal Garden",
        description: "Cultivating over 120 species of rare medicinal plants used for pharmacognosy extraction and phytomedicine experiments."
      }
    ],
    highlights: [
      "Consistent university rank holders in RTMNU B.Pharm examinations",
      "Active GPAT (Graduate Pharmacy Aptitude Test) mentorship club with high qualification rate",
      "Annual National Pharmacy Week conferences and health checkup camps",
      "Campus recruitment by Sun Pharma, Cipla, Lupin, Abbott, and Alkem"
    ],
    extracurricular: [
      {
        category: "Professional & Scientific Forums",
        items: ["Indian Pharmaceutical Association (IPA) Student Wing", "Pharma Quiz Leagues", "Research Poster Exhibitions"]
      },
      {
        category: "Community Health Outreach",
        items: ["Free Blood Donation Camps", "Diabetes & Hypertension Screening Drives", "Public Awareness against Drug Abuse"]
      }
    ],
    admissionSteps: [
      { step: 1, title: "Centralized Admission Process (CAP) Registration", description: "Register through Maharashtra State CET Cell portal for B.Pharm / D.Pharm admissions." },
      { step: 2, title: "Merit Verification & College Option Entry", description: "Select K.C. Bajaj College of Pharmacy (Institute Code) in your CAP option preference form." },
      { step: 3, title: "Seat Allotment & Document Scrutiny", description: "Report to the campus with original CET score card, HSC marksheet, and domicile certificates." },
      { step: 4, title: "Confirmation & Orientation", description: "Complete institute fee payment, apron issuance, laboratory orientation, and induction schedule." }
    ],
    documentsRequired: [
      "MHT-CET / NEET Score Card (for B.Pharm applicants)",
      "Standard XII (HSC Science with PCB/PCM) Marksheet & Certificate",
      "Standard X (SSC) Passing Certificate & Marksheet",
      "College Leaving / Transfer Certificate",
      "Maharashtra Domicile & Nationality Certificate",
      "Caste Certificate, Caste Validity & Non-Creamy Layer Certificate (if applicable)"
    ]
  },

  "mg-high-school": {
    id: "mg-high-school",
    figmaHeadline: "Mahatma Gandhi Centennial Sindhu High School",
    figmaSubtext: "Our school provides dynamic environment that empowers students to new heights.",
    figmaAboutHeadline: "Unleash students possibilities with us",
    figmaAboutParagraphs: [
      "We in Mahatma Gandhi Centennial Sindhu High School, Where the Wisdom of the East Meets with the Liberal Progressivism of the West. Mahatma Gandhi Centennial Sindhu High School is a dream come true for all the parents not only in North Nagpur but through the length and breadth of Nagpur who wish to empower their wards academically with proficiency and skills that are second to none in Central India, where learning is always a pleasure and widens the spectrum of the child’s mind. The institution takes pride in delivering holistic secondary education."
    ],
    figmaFeatures: defaultFigmaFeatures,
    figmaEventCards: defaultFigmaEventCards,
    figmaGallery: defaultFigmaGallery,
    name: "Mahatma Gandhi Centennial Sindhu High School",
    shortName: "MG Centennial High School",
    tagline: "The Flagship Heritage School Shaping Generations of Scholars since 1952",
    category: "Heritage Secondary School",
    board: "Maharashtra State Board of Secondary and Higher Secondary Education (SSC)",
    affiliationNo: "State Board Code: 06.01.002",
    established: "1952",
    grades: "Grade V to Grade X",
    medium: "English & Semi-English Medium",
    timing: "7:30 AM – 1:30 PM (Morning Shift)",
    location: "K.C. Bajaj Marg, Jaripatka, Nagpur",
    address: "Historic Central Campus, K.C. Bajaj Marg, Jaripatka, Nagpur, Maharashtra 440014",
    phone: "+91 712 264 1122 / +91 94228 99887",
    email: "mgcentennial.high@sindhueducation.org",
    image: mgHighSchoolImg,
    galleryImages: [mgHighSchoolImg, khubchandCentralImg, gajananHighImg],
    about: [
      "Mahatma Gandhi Centennial Sindhu High School is the foundational cornerstone upon which Sindhu Education Society was born in 1952, established in the historic wake of Independence to provide high-quality education to displaced families.",
      "Over seven decades, the school has graduated prominent jurists, civil servants, corporate executives, medical consultants, and visionary educators who attribute their success to the deep-rooted discipline and values imbibed in this historic quadrangle.",
      "Today, the campus seamlessly blends its timeless values with upgraded modern science labs, smart digital classrooms, extensive sports training, and dedicated teachers committed to individual student upliftment."
    ],
    vision: "To preserve our heritage of moral courage and intellectual excellence while preparing students for the dynamic opportunities of a changing world.",
    mission: "Provide affordable, value-based education that combines academic rigor, character building, cultural pride, and community service.",
    principal: {
      name: "Mrs. Pushpa R. Ahuja",
      title: "Headmistress & Educational Leader",
      message: "For over 70 years, Mahatma Gandhi Centennial has stood as a sanctuary of opportunity. We believe every child who walks through our gates has the power to achieve greatness with discipline and sincere effort."
    },
    stats: [
      { label: "Years of Educational Service", value: "74 Years", helper: "Serving since 1952" },
      { label: "Graduated Alumni", value: "35,000+", helper: "Globally accomplished" },
      { label: "Annual Board Pass Rate", value: "97%+", helper: "Consistent SSC excellence" },
      { label: "Assembly Quadrangle", value: "1,500+", helper: "Student capacity" }
    ],
    academicStreams: [
      {
        title: "Upper Primary (Grade V to VII)",
        description: "Transitioning students into structured disciplinary study with emphasis on English communication, math foundational tricks, and environmental curiosity.",
        subjects: ["English Language & Grammar", "Mathematics", "General Science", "Social Studies", "Hindi & Marathi", "Physical Training"]
      },
      {
        title: "Secondary (Grade VIII to X)",
        description: "Preparation for the Maharashtra SSC Board exams with dedicated revision modules, pre-board mock testing, and individual academic counseling.",
        subjects: ["Algebra & Geometry", "Science & Technology", "History & Political Science", "Geography & Economics", "Languages", "Environmental Education"]
      }
    ],
    facilities: [
      {
        iconName: "book",
        title: "Historic Central Assembly Quadrangle",
        description: "Spacious iconic quadrangle hosting daily multi-faith morning prayers, national day celebrations, and inter-house assemblies."
      },
      {
        iconName: "flask",
        title: "Upgraded Science Experimentation Wing",
        description: "Modernized chemistry, physics, and biology laboratories equipped for secondary board practical curriculums."
      },
      {
        iconName: "laptop",
        title: "Computer Application Laboratory",
        description: "Broadband connected desktop suite providing digital literacy, typing mastery, and basic coding modules."
      },
      {
        iconName: "trophy",
        title: "Sports & Physical Training Arena",
        description: "Coaching in volleyball, table tennis, badminton, yoga, and drills under trained physical education instructors."
      },
      {
        iconName: "shield",
        title: "Active NCC & Scouts Troop",
        description: "Junior NCC and Scouts battalion regularly participating in Republic Day parades and state-level training camps."
      }
    ],
    highlights: [
      "The mother institution of Sindhu Education Society (founded 1952)",
      "Thousands of alumni serving as doctors, lawyers, IAS officers, and entrepreneurs",
      "Regular inter-school debate and quiz championships",
      "Distinguished cultural team participating in regional youth festivals"
    ],
    extracurricular: [
      {
        category: "Leadership & Drills",
        items: ["NCC Air & Army Wing Units", "Bharat Scouts & Guides", "Student Prefect Council", "Disaster Safety Squad"]
      },
      {
        category: "Creative Expression",
        items: ["Patriotic Song Competitions", "Sindhi Cultural Folk Programs", "Science Model Exhibitions", "Creative Writing"]
      }
    ],
    admissionSteps: [
      { step: 1, title: "Prospectus & Application Collection", description: "Collect the admission packet from the historical administrative block." },
      { step: 2, title: "Document Verification", description: "Verification of birth certificate, previous school records, and residential details." },
      { step: 3, title: "Principal Interaction", description: "Brief introductory meeting with the candidate and parents." },
      { step: 4, title: "Roll Number & Section Allotment", description: "Final registration, identity card issuance, and timetable distribution." }
    ],
    documentsRequired: [
      "Original Transfer Certificate (TC) from recognized previous school",
      "Last academic year marksheet / progress report card",
      "Student Aadhaar Card copy",
      "Caste Certificate (for state scholarship benefits)",
      "4 passport size color photographs"
    ]
  },

  "mg-english-primary": {
    id: "mg-english-primary",
    figmaHeadline: "Mahatma Gandhi Centennial Sindhu English Primary High school & Junior College",
    figmaSubtext: "Our school provides dynamic environment that empowers students to new heights.",
    figmaAboutHeadline: "Unleash students possibilities with us",
    figmaAboutParagraphs: [
      "We in Mahatma Gandhi Centennial Sindhu English Primary High school & Junior College believe that a happy child is a successful individual. Founded in 1952 it is a non-aided private school in the North Nagpur with a mission to empower children to achieve their greatest potential both as students and as members of the society. We create education to gives learner ability to think autonomously through various platform or opportunities."
    ],
    figmaFeatures: [
      {
        title: "E-board facilities",
        date: "2 January 2025",
        iconType: "tech",
        badge: "Smart Tech 2024-25",
        description: "In a transformative step toward modernizing education, Mahatma Gandhi Centennial Sindhu English Primary High School and Junior College has been offering E-board facilities to its students since the academic year 2023-2024. This initiative underscores the institution's commitment to leveraging technology to provide an enriched, interactive, and student-centric learning experience. Interactive Learning: E-boards support interactive presentations, quizzes, and activities, keeping students actively engaged, Students can directly interact with content through touch. Enhanced Multimedia Integration: Teachers can incorporate videos, animations, 3D models, and simulations into lessons to explain complex concepts effectively."
      },
      {
        title: "Artificial Intelligence (AI) course",
        date: "2 January 2025",
        iconType: "tech",
        description: "Mahatma Gandhi Centennial Sindhu English Primary High School and Junior College has taken a significant step forward in embracing the future of education by introducing an Artificial Intelligence (Al) course starting from the academic year 2023-2024. This forward-thinking initiative places the institution at the forefront of modern educational trends, preparing its students for a world increasingly driven by technology and innovation. Building Future-Ready Skills: The course aims to equip students with essential skills in artificial intelligence, including machine learning, natural language processing, and robotics, fostering their ability to navigate and contribute to the Al-driven landscape of the 21st century."
      },
      {
        title: "Spoken English Course",
        date: "18 December 2024",
        iconType: "staff",
        description: "In a progressive move to enhance students communication skills, Mahatma Gandhi Centennial Sindhu English Primary High School and Junior College has introduced a Spoken English course starting from the academic year 2024-2025. This initiative reflects the institutions commitment to equipping students with essential language skills to succeed in academics, careers, and global interactions. Focus on Fluency and Confidence: The course prioritizes improving students' ability to speak English confidently in various contexts, including public speaking, discussions, and interviews. Professional Guidance: The program is conducted by experienced language instructors, trained to cater to the diverse learning needs of students."
      },
      {
        title: "Fluency & Comprehension Focus",
        date: "18 December 2024",
        iconType: "culture",
        description: "Activities designed to encourage spontaneous speech help students become more comfortable speaking English without hesitation. These activities often include impromptu speeches, quick-thinking exercises, and conversational practice with peers. Over time, students develop the ability to speak more smoothly and naturally, reducing the fear of making mistakes. Comprehension skills are equally important and are honed through listening exercises that expose students to various English accents and speech patterns. By improving their listening skills, students can better understand spoken English in different contexts."
      }
    ],
    figmaTestimonials: [
      {
        name: "Karan",
        date: "1 week ago",
        quote: "My experience is so nice, and received me very politely. The learning environment is exceptionally supportive. The teachers take genuine interest in each student's progress and character."
      },
      {
        name: "Catherine",
        date: "10 days ago",
        quote: "I love the new smart E-board curriculum and the faculty support is excellent. They respond in a timely manner with loads of helpful information about academic enrichment and creative development."
      },
      {
        name: "Peter",
        date: "2 weeks ago",
        quote: "Visited the campus. Facilities are exceptional, particularly the new interactive AI labs and spoken English modules. Very satisfied with the management and standard of education."
      }
    ],
    figmaEventCards: defaultFigmaEventCards,
    figmaGallery: defaultFigmaGallery,
    name: "Mahatma Gandhi Centennial Sindhu English Primary, High School & Jr. College",
    shortName: "MG English Primary & Jr College",
    tagline: "Comprehensive K-12 English Medium Education from Foundational Steps to Higher Secondary",
    category: "Composite K-12 English Medium Campus",
    board: "Maharashtra State Board (SSC & HSC)",
    affiliationNo: "Govt. Recognized Composite Campus",
    established: "1988",
    grades: "Grade 1st to Grade XII (Science & Commerce)",
    medium: "Full English Medium",
    timing: "8:00 AM – 2:30 PM",
    location: "K.C. Bajaj Marg, Jaripatka, Nagpur",
    address: "SES Educational Enclave, K.C. Bajaj Marg, Jaripatka, Nagpur, Maharashtra 440014",
    phone: "+91 712 264 5533 / +91 98225 66778",
    email: "mgenglish.campus@sindhueducation.org",
    image: mgEnglishPrimaryImg,
    galleryImages: [mgEnglishPrimaryImg, khubchandCentralImg, mgKindergartenImg],
    about: [
      "Mahatma Gandhi Centennial Sindhu English Primary High School & Junior College is an expansive modern composite campus designed to provide an unbroken educational journey from foundational primary grades through higher secondary board success.",
      "With full English-medium instruction, the institution emphasizes phonetic clarity, expressive spoken communication, creative arithmetic, and high-energy co-curricular participation.",
      "The attached Junior College wing offers focused coaching in Science and Commerce streams with dedicated laboratory facilities and competitive examination orientation."
    ],
    vision: "To provide an integrated, continuous English-medium learning ecosystem where students seamlessly develop academic mastery, modern technological aptitude, and humane values.",
    mission: "Deliver high-quality primary, secondary, and higher secondary education that prepares youth for dynamic college careers and global opportunities.",
    principal: {
      name: "Mrs. Sunita K. Sharma",
      title: "Campus Principal",
      message: "Our multi-tiered campus provides stability and growth across every crucial childhood phase. From a child's first sentence in English to their final junior college board marks, we guide every milestone with care."
    },
    stats: [
      { label: "Enrolled Students", value: "2,400+", helper: "Across Grade 1 to 12" },
      { label: "English Medium Track", value: "35+ Years", helper: "Established excellence" },
      { label: "Science & Comm Labs", value: "6 Labs", helper: "Modern practical equipment" },
      { label: "Faculty Members", value: "85+", helper: "Experienced & certified" }
    ],
    academicStreams: [
      {
        title: "Primary Wing (Grade 1 to 4)",
        description: "Child-centered English medium curriculum instilling early numeracy, vocabulary expansion, curiosity-driven science, and moral values.",
        subjects: ["English Literature & Grammar", "Mathematics", "Environmental Studies", "General Knowledge", "Computer Basics", "Hindi/Marathi"]
      },
      {
        title: "Secondary Wing (Grade 5 to 10)",
        description: "Rigorous state board syllabus tailored for English medium learners, blending theoretical concepts with practical experiments.",
        subjects: ["English", "Mathematics (Algebra & Geometry)", "General Science", "Social Sciences", "Information Technology", "Health & Physical Ed"]
      },
      {
        title: "Junior College Wing (Grade 11 & 12)",
        description: "Specialized higher secondary streams in Science and Commerce preparing students for board honors and competitive exams.",
        subjects: ["Science: Physics, Chemistry, Math, Biology, Comp. Science", "Commerce: Bookkeeping & Accountancy, Economics, Org. of Commerce, Secretarial Practice"]
      }
    ],
    facilities: [
      {
        iconName: "laptop",
        title: "Interactive Smart Classrooms",
        description: "Multimedia projectors and smart audio systems making concepts come alive in English medium lessons."
      },
      {
        iconName: "flask",
        title: "Integrated Junior College Labs",
        description: "Well-ventilated laboratories for Physics, Chemistry, and Biology designed for senior secondary practical boards."
      },
      {
        iconName: "book",
        title: "Comprehensive School Library",
        description: "Age-graded storybooks, graded reading schemes, encyclopedias, and higher secondary competitive books."
      },
      {
        iconName: "trophy",
        title: "Sports & Fitness Quadrangle",
        description: "Court facilities for badminton, basketball practice, table tennis, and structured physical drill training."
      },
      {
        iconName: "music",
        title: "Cultural Activity & Auditory Hall",
        description: "Multi-purpose auditorium hosting drama, elocution, debate competitions, and annual school day performances."
      }
    ],
    highlights: [
      "Seamless progression from Grade 1 through Grade 12 under one administrative leadership",
      "High distinction rate in English medium SSC and HSC board examinations",
      "Active spoken English development clubs and phonics workshops",
      "Annual Inter-School Cultural Fest and Science Exhibition"
    ],
    extracurricular: [
      {
        category: "Spoken & Performing Arts",
        items: ["English Debate Club", "Elocution Contests", "School Choir & Band", "One-Act Theatre"]
      },
      {
        category: "Sports & Physical Vitality",
        items: ["Basketball", "Badminton", "Athletics", "Karate Self-Defense Training"]
      }
    ],
    admissionSteps: [
      { step: 1, title: "Admission Registration", description: "Fill the admission enquiry form online or at the school counter." },
      { step: 2, title: "Child & Parent Interaction", description: "Friendly interactive session to assess basic readiness and grade suitability." },
      { step: 3, title: "Document Scrutiny", description: "Verification of age proof, previous report cards, and transfer certificate." },
      { step: 4, title: "Seat Allocation & Welcome", description: "Formal fee deposit, uniform and book kit collection, and batch allocation." }
    ],
    documentsRequired: [
      "Birth Certificate (Original & Photocopy) for primary admissions",
      "Transfer Certificate (TC) counter-signed by education officer for secondary/JC",
      "Previous Class Marksheet / Progress Report",
      "Student & Parent Aadhaar Card copies",
      "3 passport size color photographs"
    ]
  },

  "mg-kindergarten": {
    id: "mg-kindergarten",
    figmaHeadline: "Mahatma Gandhi Kindergarten School.",
    figmaSubtext: "Our school provides dynamic environment that empowers students to new heights.",
    figmaAboutHeadline: "Unleash students possibilities with us",
    figmaAboutParagraphs: [
      "Sindhu Education Society’s glorious journey from humble beginnings to a premier educational institution in north Nagpur. Established on 1st July 1952, Sindhu Education Society was the brainchild of a colossal visionary and an ideal educationist. Shri K.C. Bajaj and his three brothers came to India from Pakistan at the time of partition.",
      "What began as a small institute with just two rooms, a handful of students, and K.C. Bajaj and his brothers as teachers, administrators, and everything else in Maskasath has now grown into a sprawling campus with a serene ambience for learning in Jaripatka. Over the years, it has flourished into several institutions under its wing, including Mahatma Gandhi Centennial Sindhu Kindergarten School, providing a strong foundation for young learners, and contributing to its rich educational legacy.",
      "Learning Programs Pre-Nursery\n(2-3 years)\nNursery KG I\n(4–5 years) KG II\n(5–6 years)"
    ],
    figmaPillars: [
      {
        title: "1.Social and Emotional Development",
        description: "We believe in nurturing well-rounded individuals. Our cIn kindergarten, fostering social and emotional skills is vital for building a strong foundation for future relationships. Children learn to navigate group dynamics through structured activities that promote cooperation, such as group projects and team games. They are guided in understanding different perspectives, helping them to develop empathy and conflict resolution skills. Daily routines provide opportunities for children to practice self-regulation, such as taking turns and managing frustration. Teachers also create a safe environment where children can express their emotions freely, supporting their emotional intelligence.urriculum goes beyond textbooks, focusing on character development, values, and practical skills."
      },
      {
        title: "2. Cognitive Development",
        description: "Cognitive development in kindergarten involves nurturing curiosity and encouraging critical thinking through exploration. Children engage in thematic units that integrate subjects such as math, science, and literacy. For example, a unit on nature might involve outdoor exploration, counting leaves, and storytelling about plants and animals. Puzzles and strategy games are incorporated to enhance problem-solving skills. Children are encouraged to hypothesize, test their ideas, and reflect on outcomes, cultivating a mindset of inquiry and experimentation that lays the groundwork for lifelong learning."
      },
      {
        title: "3. Language and Literacy Development",
        description: "Language and literacy development in kindergarten emphasizes phonemic awareness and vocabulary building through interactive and engaging methods. Storytime is not just about listening; children participate in predicting story outcomes and discussing characters,enhancingcomprehension skills.They engage in language-rich activities such as rhyming, word games, and storytelling, which help develop both oral and written communication skills. Writing centers allow children to explore their creativity through journaling, labeling drawings, and composing simple sentences,reinforcing their understanding of written language."
      },
      {
        title: "4. Physical Development",
        description: "Physical development encompasses both fine and gross motor skills, which are crucial for overall health and learning. Children engage in daily physicalactivities that promote coordination, balance, and strength, such as running, jumping, and climbing. Fine motor skills are refined through arts and crafts, cooking activities, and building projects, which require precision and control. Outdoor play is emphasized, allowing children to explore their environment and develop their sensory awareness. Programs may include yoga and movement activities, promoting body awareness and mindfulness"
      },
      {
        title: "5. Creativity and Imagination",
        description: "Creativity is a central theme in kindergarten, where children. are encouraged to express themselves through various art forms. They engage in dramatic play, where they can enac stories and scenarios, fostering imagination and language skills. Music and movement activities introduce rhythm and melody, allowing children to express their feelings and creativity through song and dance. Collaborative art projects encourage teamwork and creative expression, while exposure to different cultural art forms broadens their appreciation for diversity in creativity."
      },
      {
        title: "6. Social Skills Through Play",
        description: "Play is integral to developing social skills in kindergarten. Through cooperative games and structured playtime, children learn to collaborate, negotiate, and respect others’ opinions. Teachers facilitate discussions about sharing, taking turns, and resolving conflicts in a constructive manner. Role-playing exercises help children practice social scenarios, enhancing their ability to navigate complex social situations. Additionally, inclusive play encourages children to appreciate differences among peers, fostering a sense of belonging and community within the classroom.."
      },
      {
        title: "7. Parental Involvement",
        description: "Active parental involvement enhances the kindergarten experience for children. Regular communication between teachers and parents includes updates on classroom activities, development milestones, and suggestions for home activities. Workshops are offered to equip parents with tools and strategies to support their child’s learning journey at home. Family events, such as open houses and curriculum nights, provide opportunities for parents to engage with educators and learn about the school’s approach to early childhood education. This partnership between home and school is vital for reinforcing learning and supporting children’s development."
      },
      {
        title: "8. Assessment and Individual Growth",
        description: "Assessment in kindergarten is conducted through ongoing observations and informal assessments that focus on children’s progress across various domains. Teachers use checklists and portfolios to track individual growth, allowing them to tailor instruction to meet each child’s unique needs. Feedback is provided in a positive and constructive manner, highlighting strengths and areas for improvement. This approach encourages a growth mindset, where children are motivated to embrace challenges and celebrate their achievements, fostering a love for learning"
      },
      {
        title: "9. Integration of Technology",
        description: "While hands-on learning is emphasized, technology is also integrated into the kindergarten curriculum in age appropriate ways. Interactive educational software and apps can support literacy and math skills, providing children with engaging tools to enhance their learning experience. Smartboards and tablets may be used for interactive storytelling and educational games, fostering digital literacy from an early age. Technology is introduced as a complement to traditional learning, helping children develop 21st-century skills necessary for their future."
      },
      {
        title: "10. Cultural Awareness and Diversity",
        description: "Kindergarten programs often include activities that promote cultural awareness and celebrate diversity. Children are exposed to different cultures through stories, music, food, and celebrations of various holidays. Discussions about differences and similarities among peers encourage respect and understanding. By exploring diverse perspectives, children learn to appreciate and celebrate individuality, fostering a sense of belonging for all students."
      }
    ],
    figmaActivities: [
      {
        title: "Garden Day",
        description: "Kindergarten programs often include activities that promote cultural awareness and celebrate diversity. Children are exposed to different cultures through stories, music, food, and celebrations of various holidays. Discussions about differences and similarities among peers encourage respect and understanding. By exploring diverse perspectives, children learn to appreciate and celebrate individuality, fostering a sense of belonging for all students."
      },
      {
        title: "Sensory Play",
        description: "Sensory play activities, such as exploring different textures with sand, water, and playdough, support fine motor development and sensory awareness."
      },
      {
        title: "Storytelling & Music",
        description: "Storytelling sessions, where children take turns narrating their own stories or acting out characters, improve language skills and boost confidence in public speaking.\n\nIntegrating music and movement through songs and dance not only fosters rhythm and coordination but also promotes a love for learning through playful expression.\n\nOverall, these diverse activities create a dynamic learning environment that supports social, emotional, and intellectual growth in young learners, laying a strong foundation for their future education."
      },
      {
        title: "Creative Arts",
        description: "Art projects, like painting with natural materials or crafting with recycled items, encourage creativity and self-expression, helping children to articulate their thoughts and ideas visually."
      }
    ],
    figmaFeatures: defaultFigmaFeatures,
    figmaEventCards: defaultFigmaEventCards,
    figmaGallery: defaultFigmaGallery,
    name: "Mahatma Gandhi Kindergarten School",
    shortName: "MG Kindergarten",
    tagline: "Where Happy Beginnings Spark Lifelong Curiosity, Wonder & Joyful Growth",
    category: "Early Childhood & Pre-Primary Center",
    board: "Foundational Stage (Aligned with NEP 2020 Early Years Framework)",
    established: "1995",
    grades: "Nursery, Lower Kindergarten (LKG) & Upper Kindergarten (UKG)",
    medium: "English Immersion with Bilingual Warmth",
    timing: "9:00 AM – 1:00 PM (Child-Friendly Hours)",
    location: "Jaripatka, Nagpur",
    address: "Sindhu Education Complex, Gate No. 2, Jaripatka, Nagpur, Maharashtra 440014",
    phone: "+91 712 264 3344 / +91 99230 11223",
    email: "kindergarten@sindhueducation.org",
    image: mgKindergartenImg,
    galleryImages: [mgKindergartenImg, khubchandCentralImg, mgEnglishPrimaryImg],
    about: [
      "Mahatma Gandhi Kindergarten School is a colorful, secure, and nurturing early-childhood sanctuary crafted specially for toddlers taking their first wondrous steps into the world of learning.",
      "Adhering to the National Education Policy (NEP 2020) Foundational Stage framework, our pedagogy completely avoids rote memorization. Instead, learning unfolds through playful motor games, storytelling circles, tactile sand-and-water exploration, rhythm, and sensory discovery.",
      "Our loving, specially trained early-childhood educators ensure each toddler feels safe, cherished, and excited to explore new ideas every single morning."
    ],
    vision: "To provide a joyous, secure, and stimulating early-years environment that cultivates natural curiosity, social warmth, and a lifelong love for learning.",
    mission: "Nurture foundational literacy, motor coordination, creative expression, and emotional security through evidence-backed play-way methodologies.",
    principal: {
      name: "Mrs. Meena R. Lalwani",
      title: "Head of Pre-Primary Education",
      message: "Childhood is a precious garden, not a race. In our kindergarten, children laugh, explore, paint their dreams, and discover the wonder of books surrounded by warmth, safety, and encouragement."
    },
    stats: [
      { label: "Teacher-Child Ratio", value: "1:15", helper: "With dedicated nanny support" },
      { label: "Play & Activity Zones", value: "8 Unique", helper: "Sensory, Sand, Toy & Book" },
      { label: "Safety Rating", value: "100%", helper: "Childproof furniture & CCTV" },
      { label: "Smiles Every Day", value: "100%", helper: "Joy-first methodology" }
    ],
    academicStreams: [
      {
        title: "Nursery (Ages 3 to 4 Years)",
        description: "Gentle transition from home to school focused on social adjustment, vocal confidence, fine motor grasp, and sensory fun.",
        subjects: ["Rhymes & Storytelling", "Color & Shape Recognition", "Clay Modeling & Finger Painting", "Gross Motor Play & Balancing", "Social Etiquette & Sharing"]
      },
      {
        title: "Lower Kindergarten - LKG (Ages 4 to 5 Years)",
        description: "Introducing phonics sounds, early tracing, number concepts through counting objects, and environmental awareness.",
        subjects: ["Jolly Phonics Reading Readiness", "Pre-Math Number Concepts (1-50)", "Environmental Wonder (Plants, Animals, Weather)", "Art & Craft Activities", "Music & Movement"]
      },
      {
        title: "Upper Kindergarten - UKG (Ages 5 to 6 Years)",
        description: "Preparing confident readers and writers ready for Grade 1 with simple sentence formation, basic addition, and self-expression.",
        subjects: ["Sight Words & Early Sentence Reading", "Writing Alphabet & Numbers (1-100)", "Simple Addition & Subtraction Concepts", "Conversational English Skills", "Science Wonder Experiments"]
      }
    ],
    facilities: [
      {
        iconName: "trophy",
        title: "Vibrant Indoor Toy & Play Kingdom",
        description: "Padded floor play stations with rocking horses, indoor slides, colorful ball pits, and building block arenas."
      },
      {
        iconName: "book",
        title: "Storytelling & Puppet Corner",
        description: "Cozy reading circle with oversized picture storybooks, hand puppets, and audio rhyme players."
      },
      {
        iconName: "music",
        title: "Rhythm & Expression Stage",
        description: "Dedicated music area where little stars practice stage poise, action songs, and simple dance choreographies."
      },
      {
        iconName: "shield",
        title: "Ultra-Safe Childproof Infrastructure",
        description: "Rounded corner furniture, non-slip flooring, low-height child washrooms, and comprehensive video monitoring."
      },
      {
        iconName: "heart",
        title: "Pediatric First Aid & Wellness Room",
        description: "Rest beds, trained caregiver nannies, and pediatric health checkup monitoring."
      }
    ],
    highlights: [
      "Pioneer in play-based foundational NEP 2020 learning in North Nagpur",
      "Zero stress, no exam policy for healthy emotional development",
      "Celebrations of Grandparents Day, Color Days, Fruit Days, and Animal Kingdom Days",
      "Direct smooth priority admission pathway into Sindhu Society Primary Schools"
    ],
    extracurricular: [
      {
        category: "Creative Explorations",
        items: ["Finger & Vegetable Painting", "Origami & Paper Craft", "Clay Sculpting", "Role Playing & Fancy Dress"]
      },
      {
        category: "Movement & Music",
        items: ["Action Rhyme Enactments", "Mini Athletics Race Days", "Children's Yoga Poses", "Percussion Rhythm Games"]
      }
    ],
    admissionSteps: [
      { step: 1, title: "Friendly Campus Visit", description: "Parents and toddler visit our colorful classrooms and play areas." },
      { step: 2, title: "Registration & Interaction", description: "A relaxed, non-evaluative conversation to understand the child's routine and habits." },
      { step: 3, title: "Admission Confirmation", description: "Submission of birth document and health history." },
      { step: 4, title: "Orientation & Gradual Transition", description: "Special phased settling schedule (short hours) during the first two weeks." }
    ],
    documentsRequired: [
      "Original & Copy of Official Birth Certificate",
      "Child's Immunization / Vaccination Record Copy",
      "Parents' Aadhaar Card / Address Proof copies",
      "4 recent passport size photographs of child and family photo"
    ]
  },

  "khubchand-junior": {
    id: "khubchand-junior",
    figmaHeadline: "Khubchand Bajaj Junior College.",
    figmaSubtext: "Our school provides dynamic environment that empowers students to new heights.",
    figmaAboutHeadline: "Unleash students possibilities with us",
    figmaAboutParagraphs: [
      "Khubchand Bajaj Junior College: Shaping the Future Since 2007",
      "Every student receives personalized attention, paving the way for academic and professional achievements. Beyond academics, we focus on holistic development by encouraging students to participate in extracurricular activities, leadership programs, and community initiatives. Our mission is to nurture well-rounded individuals who are prepared to make meaningful contributions to society.",
      "Khubchand Bajaj Junior College is more than an institution; it is a thriving community where learning, growth, and empowerment come together. We invite you to join us in shaping a brighter future—one student at a time."
    ],
    figmaFeatures: [
      {
        title: "Seminar Hall",
        iconType: "auditorium",
        description: "Welcome to Khubchand Bajaj Junior College Seminar Hall, a state-of-the-art venue designed to accommodate a wide range of events, including conferences, seminars, workshops, and more. With ample space and modern amenities, our seminar hall offers an ideal setting for intellectual discussions, collaborative learning, and academic engagements."
      },
      {
        title: "Infrastructure",
        iconType: "staff",
        description: "Khubchand Bajaj Junior College, situated in Mankapur, Jaripatka, Nagpur, boasts a well-maintained and vibrant campus designed to foster an enriching academic environment. The infrastructure reflects a combination of modern facilities and an inviting ambiance, ensuring students have access to the resources they need for holistic development."
      },
      {
        title: "Smart Classrooms",
        iconType: "tech",
        description: "Our classrooms are thoughtfully designed to foster a positive and productive learning environment, ensuring both comfort and engagement for the students. With modern facilities and an interactive setup, we aim to create spaces where students feel motivated, focused, and inspired to reach their full potential."
      },
      {
        title: "Laboratories",
        iconType: "health",
        description: "We have well-equipped labs and laboratories that provide students with hands-on learning experiences, enhancing their understanding of theoretical concepts. Our facilities are designed to support a wide range of academic disciplines, ensuring that students have access to the tools and resources they need to excel."
      }
    ],
    figmaEventCards: defaultFigmaEventCards,
    figmaGallery: defaultFigmaGallery,
    name: "Khubchand Bajaj Junior College",
    shortName: "KB Junior College",
    tagline: "Mastery in Higher Secondary Academics & Teacher Education Excellence",
    category: "Higher Secondary & Teacher Training Institution",
    board: "Maharashtra State Board (HSC) & SCERT Maharashtra (D.El.Ed)",
    established: "1994",
    grades: "Grade XI & XII (Science, Commerce) & D.El.Ed 2-Year Diploma",
    medium: "English & Marathi Medium",
    timing: "11:00 AM – 5:30 PM",
    location: "WCL Road, Mankapur / Jaripatka, Nagpur",
    address: "Near WCL Headquarters Road, Jaripatka / Mankapur, Nagpur, Maharashtra 440014",
    phone: "+91 712 258 7766 / +91 94231 22334",
    email: "kb.juniorcollege@sindhueducation.org",
    image: khubchandJuniorImg,
    galleryImages: [khubchandJuniorImg, khubchandCentralImg, mgHighSchoolImg],
    about: [
      "Khubchand Bajaj Junior College is a recognized powerhouse of higher secondary excellence, consistently delivering stellar results in the Maharashtra HSC Board Examinations across Science and Commerce streams.",
      "The campus also houses an esteemed D.El.Ed (Diploma in Elementary Education) wing, recognized by the state council for producing passionate, certified primary teachers who serve schools across the state.",
      "With disciplined attendance tracking, specialized competitive coaching, advanced science laboratories, and experienced senior lecturers, this institution acts as a vital bridge between school and university."
    ],
    vision: "To guide youth toward professional excellence in higher education and prepare dedicated educators for the state's schools.",
    mission: "Deliver targeted higher secondary education and teacher training programs with emphasis on concept mastery, competitive examination readiness, and moral accountability.",
    principal: {
      name: "Prof. V. M. Joshi",
      title: "Principal & Senior Lecturer",
      message: "Junior college represents the two most pivotal years in a student's educational trajectory. We provide the mentorship, rigorous academic schedule, and personal guidance needed to unlock top professional colleges."
    },
    stats: [
      { label: "HSC Pass Percentage", value: "96.8%", helper: "Distinctions in Science & Comm" },
      { label: "D.El.Ed Certification", value: "100%", helper: "Government recognized teachers" },
      { label: "Laboratory Suites", value: "5 Dedicated", helper: "Physics, Chem, Bio, IT" },
      { label: "Alumni in Engg/Medicine", value: "3,500+", helper: "Over the last 25 years" }
    ],
    academicStreams: [
      {
        title: "HSC Science Stream (Grade XI & XII)",
        description: "Rigorous curriculum focused on physics, chemistry, mathematics, and biology with regular test series for MHT-CET, JEE, and NEET.",
        subjects: ["Physics", "Chemistry", "Mathematics & Statistics", "Biology", "Computer Science / Information Technology", "English & Marathi/Hindi"]
      },
      {
        title: "HSC Commerce Stream (Grade XI & XII)",
        description: "Comprehensive financial, business, and economic education paving the way for CA Foundation, CMA, B.Com, and BBA degrees.",
        subjects: ["Bookkeeping & Accountancy", "Economics", "Organization of Commerce & Management", "Secretarial Practice / Math", "English", "Second Language"]
      },
      {
        title: "D.El.Ed (Diploma in Elementary Education - 2 Years)",
        description: "State-recognized teacher certification program training educators in child psychology, instructional design, and classroom management.",
        subjects: ["Child Development & Psychology", "Pedagogy of Primary Subjects", "ICT in Education", "School Internship Practicum", "Action Research"]
      }
    ],
    facilities: [
      {
        iconName: "flask",
        title: "Well-Equipped Science Laboratories",
        description: "Modern practical setups catering to HSC board examination protocols and advanced experimental projects."
      },
      {
        iconName: "laptop",
        title: "IT & Digital Accounting Lab",
        description: "High-speed computer lab teaching programming languages, Tally ERP, and office productivity tools."
      },
      {
        iconName: "book",
        title: "Reference & Competitive Exam Library",
        description: "Stocked with textbooks, reference treatises, competitive entrance question banks, and education journals."
      },
      {
        iconName: "trophy",
        title: "Campus Sports & Recreation Hall",
        description: "Facilities for indoor badminton, chess championships, table tennis, and outdoor track games."
      }
    ],
    highlights: [
      "Dedicated coaching batches for MHT-CET and competitive entrance exams",
      "Annual State Board Merit position holders in Nagpur Division",
      "100% placement assistance and school practicums for D.El.Ed teacher trainees",
      "Affordable government-regulated fee structure with scholarships"
    ],
    extracurricular: [
      {
        category: "Academic & Professional Seminars",
        items: ["Career Guidance Symposiums", "CA/CS Mentorship Sessions", "Science Model Competitions"]
      },
      {
        category: "Cultural & Sports",
        items: ["Annual Sports Meet", "Elocution & Essay Contests", "Teacher Day Celebrations"]
      }
    ],
    admissionSteps: [
      { step: 1, title: "Centralized Online HSC Portal Registration", description: "Apply through the official 11th admission portal (Nagpur Division)." },
      { step: 2, title: "Option Form Allotment", description: "Select Khubchand Bajaj Junior College (College Code) as preferred option." },
      { step: 3, title: "Document Verification at College Counter", description: "Present SSC marksheet, school leaving certificate, and allotment letter." },
      { step: 4, title: "Final Enrollment", description: "Payment of fees, issuance of college ID card, and academic calendar distribution." }
    ],
    documentsRequired: [
      "Original 10th (SSC) Passing Certificate & Marksheet",
      "Original School Leaving Certificate (TC)",
      "Online Admission Allotment Letter",
      "Aadhaar Card copy & Domicile Certificate",
      "Caste Certificate & Validity (if claiming reservation quota)",
      "4 recent passport size photographs"
    ]
  },

  "chirayu-education-1": {
    id: "chirayu-education-1",
    name: "Chirayu K.C. Bajaj College of Education",
    shortName: "Chirayu B.Ed College",
    tagline: "Shaping Transformative, Empathetic & Globally Competent Educators",
    category: "Professional Teacher Training College",
    board: "NCTE Recognized • Affiliated to RTM Nagpur University",
    affiliationNo: "NCTE Code: WRC/APW00XXX | RTMNU Affiliation",
    established: "2005",
    grades: "Bachelor of Education (B.Ed - 2 Years Professional Degree)",
    medium: "English & Marathi Medium",
    timing: "10:30 AM – 5:00 PM (Monday to Saturday)",
    location: "Near CMPDI, Jaripatka, Nagpur",
    address: "Plot No. 1 & 2, Near CMPDI Office, K.C. Bajaj Marg, Jaripatka, Nagpur, Maharashtra 440014",
    phone: "+91 712 265 9900 / +91 98222 33445",
    email: "chirayu.bed@sindhueducation.org",
    image: chirayuEducationImg,
    galleryImages: [chirayuEducationImg, khubchandCentralImg, mgHighSchoolImg],
    about: [
      "Chirayu K.C. Bajaj College of Education stands at the forefront of pedagogical training in Central India, fully recognized by the National Council for Teacher Education (NCTE) and affiliated with Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU).",
      "Believing that great nations are built by inspired teachers, the college equips student-teachers with advanced educational psychology, modern instructional technologies, micro-teaching mastery, and inclusive education paradigms.",
      "Our graduates successfully serve in prestigious CBSE, ICSE, and State Board schools across India, backed by hands-on teaching practicums across our own network of 12 partner schools."
    ],
    vision: "To be an institution of national acclaim that produces innovative, reflective, and value-driven teacher-leaders who transform classrooms.",
    mission: "Impart comprehensive teacher education blending contemporary pedagogical theories with real-world school immersion, educational research, and societal dedication.",
    principal: {
      name: "Dr. Pratibha M. Deshmukh",
      title: "Principal & Professor of Education",
      message: "Teaching is the supreme art of the teacher to awaken joy in creative expression and knowledge. We do not just train individuals to clear exams; we groom compassionate educators who ignite generations of young minds."
    },
    stats: [
      { label: "University Merit Ranks", value: "Top 5", helper: "Regular RTMNU rank holders" },
      { label: "Placement in Schools", value: "95%+", helper: "Across SES & leading schools" },
      { label: "Internship Partner Schools", value: "25+", helper: "Rigorous teaching practicums" },
      { label: "Specialized Pedagogy Labs", value: "4 Labs", helper: "Psychology, ICT & Science" }
    ],
    academicStreams: [
      {
        title: "B.Ed Degree Program (2 Years / 4 Semesters)",
        description: "NCTE approved curriculum focusing on psychological foundations of learning, pedagogical methods across disciplines, micro-teaching simulation, and extended school internship.",
        subjects: [
          "Philosophical & Sociological Foundations of Education",
          "Psychology of the Learner & Learning Process",
          "Pedagogy of School Subjects (Science, Math, Languages, Social Sciences)",
          "Assessment for Learning & Educational Statistics",
          "Creating an Inclusive School & Special Needs Education",
          "ICT in Education, Critical Understanding of ICT & Drama in Education"
        ]
      }
    ],
    facilities: [
      {
        iconName: "laptop",
        title: "ICT & Educational Technology Center",
        description: "Equipped with interactive whiteboards, lesson planning software, presentation consoles, and digital audio suites."
      },
      {
        iconName: "flask",
        title: "Educational Psychology Laboratory",
        description: "Standardized psychological testing apparatus for intelligence, aptitude, personality, and memory assessments."
      },
      {
        iconName: "book",
        title: "Extensive Educational Library",
        description: "Housing thousands of titles on curriculum design, educational philosophy, NCERT guidelines, and international journals."
      },
      {
        iconName: "music",
        title: "Seminar & Micro-Teaching Hall",
        description: "Acoustically treated auditorium with video recording setup for student-teacher micro-lesson evaluations."
      }
    ],
    highlights: [
      "Extensive school internship network across 12 Sindhu Education Society campuses",
      "Regular guest lectures by national educational policymakers and NCERT experts",
      "100% assistance for CTET (Central Teacher Eligibility Test) and MAHATET preparation",
      "Active social outreach conducting literacy drives in underserved communities"
    ],
    extracurricular: [
      {
        category: "Pedagogical Workshops",
        items: ["Teaching Aid Exhibition", "Action Research Presentations", "Inclusive Education Seminars"]
      },
      {
        category: "Community Immersion",
        items: ["Rural School Teaching Camps", "Environmental Literacy Drives", "Street Plays on Girl Child Education"]
      }
    ],
    admissionSteps: [
      { step: 1, title: "Maharashtra B.Ed CET Examination", description: "Appear for the state level B.Ed Common Entrance Test conducted by the State CET Cell." },
      { step: 2, title: "CAP Online Option Preference", description: "Select Chirayu K.C. Bajaj College of Education in the online centralized counseling." },
      { step: 3, title: "Verification at Campus Center", description: "Submit graduation degree marksheets, CET score, and category documents." },
      { step: 4, title: "Induction & Orientation", description: "Orientation into professional teacher ethics, curriculum roadmap, and mentor allocation." }
    ],
    documentsRequired: [
      "Maharashtra B.Ed CET Score Card & Hall Ticket",
      "Graduation / Post Graduation Marksheets (All Semesters / Years)",
      "Degree Certificate / Provisional Passing Certificate",
      "College Leaving / Transfer Certificate (TC)",
      "Domicile Certificate & Nationality Proof",
      "Caste Certificate, Validity & Non-Creamy Layer (if claiming quota benefits)"
    ]
  },

  "onkarlal-high": {
    id: "onkarlal-high",
    figmaHeadline: "Onkarlal Sindhu High School.",
    figmaSubtext: "Our school provides dynamic environment that empowers students to new heights.",
    figmaAboutHeadline: "Unleash students possibilities with us",
    figmaAboutParagraphs: [
      "We are here to make a difference, We are here to support big dreams and bright ideas. We are here to provide best education to the students We our Onkarlal Sindhu High school Jaripatka Nagpur. Established in 1952. Our school embarked on transformative journey committed to providing holistic high quality education with steadfast focus on nurturing academic excellence. The institution continues to flourish, nourish offering best education to the students. Onkarlal Sindhu High school shaping students to preparing future ready learner’s and empowering students to lead with Confidence.",
      "Education is the most powerful weapon which you can use to change the world. So we continue to strive towards educational excellence. So Join us to the journey of Learning, growth, Success and make your Children’s future Bright. The school is a proud recipient of numerous awards and Honors with our co-founder late Shri K.C Bajaj Sir who was adjudged the Best Teacher Award by the government of Maharashtra in the year 1977.",
      "The institution which started modestly is now group of Elite Institutions. The Sindhu Education Society has worked relentlessly towards realising its dreams of offering education to the backward Region from class 5 to 10. The school is enriched with well qualified and experienced teachers. Apart from standing out in academics, school regularly organizes co-curricular & extra-curricular activities to impart necessary training through project model exhibition, Competitions, workshops, sports and games."
    ],
    figmaFeatures: defaultFigmaFeatures,
    figmaEventCards: defaultFigmaEventCards,
    figmaGallery: defaultFigmaGallery,
    name: "Onkarlal Sindhu High School",
    shortName: "Onkarlal Sindhu High",
    tagline: "Dedicated to Accessible Quality Education, Community Upliftment & Character",
    category: "Heritage Secondary School",
    board: "Maharashtra State Board (SSC)",
    affiliationNo: "State Board Code: 06.01.018",
    established: "1968",
    grades: "Grade V to Grade X",
    medium: "Semi-English & State Board Curriculum",
    timing: "10:30 AM – 5:00 PM",
    location: "K.C. Bajaj Marg, Jaripatka, Nagpur",
    address: "Campus Compound, K.C. Bajaj Marg, Jaripatka, Nagpur, Maharashtra 440014",
    phone: "+91 712 264 8877 / +91 94220 88776",
    email: "onkarlal.high@sindhueducation.org",
    image: onkarlalHighImg,
    galleryImages: [onkarlalHighImg, mgHighSchoolImg, khubchandCentralImg],
    about: [
      "Onkarlal Sindhu High School has stood for over 55 years as an unshakeable pillar of affordable, high-quality community education in North Nagpur.",
      "Dedicated to the vision of holistic empowerment, the school ensures that quality secondary schooling is accessible to every hardworking student irrespective of economic background.",
      "With disciplined academic guidance, dedicated teachers, well-maintained science laboratories, and vibrant sports clubs, Onkarlal Sindhu High School continues to produce disciplined board merit achievers and proud contributors to society."
    ],
    vision: "To democratize quality secondary education and cultivate morally grounded, hardworking citizens who serve the nation with honor.",
    mission: "Provide caring, accessible academic mentorship, strong foundation in languages and sciences, and athletic opportunities for all students.",
    principal: {
      name: "Shri M. G. Wankhede",
      title: "Headmaster",
      message: "At Onkarlal Sindhu High School, we believe that dedication outshines circumstance. We nurture our students with affection, discipline, and belief in their unlimited potential."
    },
    stats: [
      { label: "Years of Educational Service", value: "58 Years", helper: "Serving since 1968" },
      { label: "Board Pass Percentage", value: "96.2%", helper: "SSC Board Excellence" },
      { label: "Active Sports Wings", value: "6 Sports", helper: "Kabaddi, Kho-Kho, Cricket" },
      { label: "Fee Concession Support", value: "100%", helper: "Government scholarship aid" }
    ],
    academicStreams: [
      {
        title: "Upper Primary (Grade V to VII)",
        description: "Foundational secondary syllabus developing computational fluency, language skills, and practical science understanding.",
        subjects: ["English", "Marathi", "Hindi", "Mathematics", "General Science", "Social Studies", "Physical Training"]
      },
      {
        title: "High School (Grade VIII to X - SSC Board)",
        description: "Targeted secondary board education with periodic unit tests, science practicals, and special remedial classes for board success.",
        subjects: ["Algebra & Geometry", "Science & Technology", "Social Sciences (History, Civics, Geography)", "Languages", "Information Technology"]
      }
    ],
    facilities: [
      {
        iconName: "flask",
        title: "Secondary Science Laboratory",
        description: "Fully stocked apparatus for state board physics, chemistry, and biology practical curriculum."
      },
      {
        iconName: "laptop",
        title: "Computer Education Room",
        description: "Computer lab providing digital literacy, basic coding, and typing skills."
      },
      {
        iconName: "book",
        title: "School Library & Reading Room",
        description: "Curated collection of regional literature, reference books, and competitive exam primers."
      },
      {
        iconName: "trophy",
        title: "Athletic Ground & Play Area",
        description: "Open campus ground for team sports, march-past drills, and physical training."
      }
    ],
    highlights: [
      "Proud five-decade legacy of uplifting first-generation learners",
      "Regular winners in inter-school traditional sports championships",
      "Free textbook and uniform distribution schemes for eligible pupils",
      "High parent satisfaction and dedicated alumni support"
    ],
    extracurricular: [
      {
        category: "Traditional Athletics",
        items: ["Kho-Kho", "Kabaddi", "Volleyball", "Long Distance Running"]
      },
      {
        category: "Cultural & Arts",
        items: ["Patriotic Singing", "Folk Dance", "Debate & Speech Contests"]
      }
    ],
    admissionSteps: [
      { step: 1, title: "Application Collection", description: "Obtain admission form from the school office." },
      { step: 2, title: "Document Submission", description: "Submit previous school TC, mark memo, and category papers." },
      { step: 3, title: "Admission Formalities", description: "Verification by headmaster and enrollment in state Saral registry." },
      { step: 4, title: "Session Commencement", description: "Collection of books and assignment to class division." }
    ],
    documentsRequired: [
      "Original Transfer Certificate (TC)",
      "Previous Class Marksheet",
      "Aadhaar Card Copy",
      "Caste Certificate (if applicable)",
      "3 passport size photographs"
    ]
  },

  "mg-hindi-primary": {
    id: "mg-hindi-primary",
    figmaHeadline: "Mahatma Gandhi Centennial Sindhu Hindi Primary School.",
    figmaSubtext: "Our school provides dynamic environment that empowers students to new heights.",
    figmaAboutHeadline: "Unleash students possibilities with us",
    figmaAboutParagraphs: [
      "Sindhu Education Society was established in July 1952 with the vision of providing quality education and contributing to the overall development of the community. Under this organization, various educational initiatives were launched, including the foundation of several schools and institutions aimed at offering accessible and quality learning opportunities.",
      "In 1974, Mahatma Gandhi Sentinel Sindhu Hindi Primary School was inaugurated, offering education from Class 1 to 4. Initially, the school provided lower-level education with a focus on the Hindi medium, gradually transitioning to include English medium education to meet the evolving needs of students and equip them with a global outlook while preserving the rich cultural heritage of the region. This initiative marked an important milestone in the growth of educational offerings under the Sindhu Education Society."
    ],
    figmaFeatures: [
      {
        title: "First Aid Facilities",
        iconType: "health",
        description: "We are equipped with first aid facilities to respond promptly to any injuries or emergencies, ensuring students’ health and safety."
      },
      {
        title: "Physical Skill Development",
        iconType: "sports",
        description: "Various physical activities are conducted regularly, helping students improve their physical skills and overall fitness."
      },
      {
        title: "Celebration of Festivals",
        iconType: "culture",
        badge: "Cultural Harmony",
        description: "We celebrate different festivals throughout the year to respect and honor various cultures, fostering unity, harmony, and traditional values among students."
      },
      {
        title: "Government Facilities",
        iconType: "government",
        description: "We ensure every student benefits from government initiatives such as free books and mid-day meals, making education more accessible."
      }
    ],
    figmaEventCards: defaultFigmaEventCards,
    figmaGallery: defaultFigmaGallery,
    name: "Mahatma Gandhi Centennial Sindhu Hindi Primary School",
    shortName: "MG Hindi Primary",
    tagline: "Nurturing Foundational Literacy, Bilingual Fluency & Cultural Roots",
    category: "Primary Learning Center",
    board: "Maharashtra State Board (Primary Wing)",
    established: "1960",
    grades: "Grade 1st to Grade 4th",
    medium: "Hindi Medium with Semi-English Focus",
    timing: "11:30 AM – 5:00 PM",
    location: "K.C. Bajaj Marg, Jaripatka, Nagpur",
    address: "K.C. Bajaj Marg, Gate No. 4, Jaripatka, Nagpur, Maharashtra 440014",
    phone: "+91 712 264 4455 / +91 94230 77889",
    email: "mghindi.primary@sindhueducation.org",
    image: mgHindiPrimaryImg,
    galleryImages: [mgHindiPrimaryImg, mgKindergartenImg, mgHighSchoolImg],
    about: [
      "Mahatma Gandhi Centennial Sindhu Hindi Primary School is a dedicated primary center founded to provide solid foundational reading, numeracy, and cultural roots to young learners.",
      "The school blends Hindi linguistic richness with growing English vocabulary (Semi-English stream), ensuring children develop early arithmetic mastery, creative expression, and strong moral character.",
      "With warm, patient teachers, clean classrooms, mid-day nutrition programs, and playful learning aids, every child feels secure and valued."
    ],
    vision: "To cultivate joyful, culturally rooted, and confident primary scholars with strong foundational literacy and numeracy.",
    mission: "Deliver caring, bilingual primary instruction ensuring no child is left behind in fundamental reading, arithmetic, and moral education.",
    principal: {
      name: "Mrs. K. B. Tiwari",
      title: "In-charge Headmistress",
      message: "The primary years lay the foundation for all future learning. We shower our young students with love, attention, and joyful learning experiences that make them eager to come to school every day."
    },
    stats: [
      { label: "Decades of Care", value: "64+ Years", helper: "Foundational education" },
      { label: "Foundational Literacy", value: "100%", helper: "Reading proficiency" },
      { label: "Mid-Day Meal Facility", value: "Fresh Daily", helper: "Nutritious & hygienic" },
      { label: "Student-Teacher Ratio", value: "20:1", helper: "Individual care" }
    ],
    academicStreams: [
      {
        title: "Primary Standards (Grade 1st to 4th)",
        description: "Engaging child-friendly syllabus covering Hindi literature, foundational English, mathematics, and environmental awareness.",
        subjects: ["Hindi Language & Literature", "English Primer & Spoken Words", "Foundational Mathematics", "Environmental Studies (EVS)", "Art, Craft & Drawing", "Physical Education & Games"]
      }
    ],
    facilities: [
      {
        iconName: "book",
        title: "Cheerful Activity Classrooms",
        description: "Decorated with educational wall charts, counting beads, alphabet blocks, and children's drawings."
      },
      {
        iconName: "heart",
        title: "Hygienic Mid-Day Meal Hall",
        description: "Clean kitchen and dining area serving hot, wholesome, nutritious meals under state health standards."
      },
      {
        iconName: "trophy",
        title: "Enclosed Safe Play Courtyard",
        description: "Secure, shaded courtyard for morning assemblies, rhyme drills, and fun outdoor games."
      }
    ],
    highlights: [
      "High attention to early reading proficiency and mental math tricks",
      "Regular free pediatric health checkups and eye screening camps",
      "Free textbooks and uniforms provided to every enrolled student",
      "Warm, supportive community partnership with parents"
    ],
    extracurricular: [
      {
        category: "Creative Expression",
        items: ["Hindi Rhyme Recitation", "Handwriting & Drawing Contests", "Clay Modeling", "Story Enactments"]
      },
      {
        category: "Games & Drill",
        items: ["Ring Games", "Mini Races & Relays", "Yoga Stretches", "Musical Chairs"]
      }
    ],
    admissionSteps: [
      { step: 1, title: "Admission Request", description: "Visit the primary school front office for registration." },
      { step: 2, title: "Birth Certificate Submission", description: "Submit age proof and parent identification details." },
      { step: 3, title: "Warm Orientation", description: "Meet the grade teacher and tour the primary classroom." },
      { step: 4, title: "Book Kit & Enrollment", description: "Collection of free textbooks, uniform guidance, and class joining." }
    ],
    documentsRequired: [
      "Official Birth Certificate",
      "Aadhaar Card copy of student and parent",
      "2 passport size color photographs",
      "Previous kindergarten progress card (if applicable)"
    ]
  }
};

// Aliases for secondary wing campuses in schoolsList
schoolsDatabase["chirayu-education-2"] = {
  ...schoolsDatabase["chirayu-education-1"],
  id: "chirayu-education-2",
  name: "Chirayu K.C. Bajaj College of Education (D.T.Ed Wing)",
  shortName: "Chirayu D.T.Ed Wing",
  category: "Primary Teacher Certification (D.T.Ed)",
  board: "NCTE Approved D.T.Ed & Primary Teacher Training",
};

schoolsDatabase["mg-junior-college"] = {
  ...schoolsDatabase["khubchand-junior"],
  id: "mg-junior-college",
  name: "Mahatma Gandhi Centennial Sindhu Junior College",
  shortName: "MG Centennial Jr College",
  category: "Higher Secondary (HSC Science & Arts)",
  board: "Maharashtra State Board (HSC)",
  location: "K.C. Bajaj Marg, Jaripatka, Nagpur",
  address: "Sindhu Education Complex, K.C. Bajaj Marg, Jaripatka, Nagpur, Maharashtra 440014",
};

// Array of all schools for easy directory listing and switcher
export const allSchoolsList: SchoolDetail[] = Object.values(schoolsDatabase);

// Helper to look up a school by id (with fallback to first school)
export function getSchoolById(id: string): SchoolDetail {
  const normalized = id?.toLowerCase().trim();
  if (normalized && schoolsDatabase[normalized]) {
    return schoolsDatabase[normalized];
  }
  // Fallback matching by partial ID or name
  const found = allSchoolsList.find(
    (s) => s.id.includes(normalized) || s.name.toLowerCase().includes(normalized)
  );
  return found || schoolsDatabase["khubchand-central"];
}
