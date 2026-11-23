import React, { useState, useEffect } from "react";
import TopBar from "../components/TopBar";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import {
  getSchoolById,
  SchoolDetail,
  FigmaFeature,
  defaultFigmaFeatures,
} from "../data/schoolsData";

// ==========================================
// Figma Assets for mg-high-school (Node 44:659)
// ==========================================
import mgHeroBannerImg from "../assets/figma-school/mg-hero-banner.jpg";
import mgAboutLeftImg from "../assets/figma-school/mg-about-left.jpg";
import mgAboutRightImg from "../assets/figma-school/mg-about-right.jpg";
import mgEventAartiImg from "../assets/figma-school/mg-event-aarti.jpg";
import mgEventPoliceImg from "../assets/figma-school/mg-event-police.jpg";
import mgEventNccImg from "../assets/figma-school/mg-event-ncc.jpg";
import mgGallery1 from "../assets/figma-school/mg-gallery-1.jpg";
import mgGallery2 from "../assets/figma-school/mg-gallery-2.jpg";
import mgGallery3 from "../assets/figma-school/mg-gallery-3.jpg";
import mgGallery4 from "../assets/figma-school/mg-gallery-4.jpg";
import mgGallery5 from "../assets/figma-school/mg-gallery-5.jpg";
import mgGallery6 from "../assets/figma-school/mg-gallery-6.jpg";

// ==========================================
// Figma Assets for mg-english-primary (Node 44:1665)
// ==========================================
import mgepHeroBannerImg from "../assets/figma-school/mgep-hero-banner.jpg";
import mgepAboutLeftImg from "../assets/figma-school/mgep-about-left.jpg";
import mgepAboutRightImg from "../assets/figma-school/mgep-about-right.jpg";
import mgepEventEboardImg from "../assets/figma-school/mgep-event-eboard.jpg";
import mgepEventSpokenImg from "../assets/figma-school/mgep-event-spoken.jpg";
import mgepEventAiImg from "../assets/figma-school/mgep-event-ai.jpg";
import mgepEventFluencyImg from "../assets/figma-school/mgep-event-fluency.jpg";
import mgepFacility1 from "../assets/figma-school/mgep-facility-1.jpg";
import mgepFacility2 from "../assets/figma-school/mgep-facility-2.jpg";
import mgepFacility3 from "../assets/figma-school/mgep-facility-3.jpg";
import mgepFacility4 from "../assets/figma-school/mgep-facility-4.jpg";
import mgepAvatarKaran from "../assets/figma-school/mgep-avatar-karan.jpg";
import mgepAvatarCatherine from "../assets/figma-school/mgep-avatar-catherine.jpg";
import mgepAvatarPeter from "../assets/figma-school/mgep-avatar-peter.jpg";
import mgepBeyond1 from "../assets/figma-school/mgep-beyond-1.jpg";
import mgepBeyond2 from "../assets/figma-school/mgep-beyond-2.jpg";
import mgepBeyond3 from "../assets/figma-school/mgep-beyond-3.jpg";
import mgepBeyond4 from "../assets/figma-school/mgep-beyond-4.jpg";
import mgepBeyond5 from "../assets/figma-school/mgep-beyond-5.jpg";
import mgepBeyond6 from "../assets/figma-school/mgep-beyond-6.jpg";
import mgepBeyond7 from "../assets/figma-school/mgep-beyond-7.jpg";
import mgepBeyond8 from "../assets/figma-school/mgep-beyond-8.jpg";

// ==========================================
// Figma Assets for mg-kindergarten (Node 44:1992)
// ==========================================
import mgkHeroBannerImg from "../assets/figma-school/mgk-hero-banner.jpg";
import mgkAboutLeftImg from "../assets/figma-school/mgk-about-left.jpg";
import mgkAboutRightImg from "../assets/figma-school/mgk-about-right.jpg";
import mgkPillar1 from "../assets/figma-school/mgk-pillar-1.jpg";
import mgkPillar2 from "../assets/figma-school/mgk-pillar-2.jpg";
import mgkPillar3 from "../assets/figma-school/mgk-pillar-3.jpg";
import mgkPillar4 from "../assets/figma-school/mgk-pillar-4.jpg";
import mgkPillar5 from "../assets/figma-school/mgk-pillar-5.jpg";
import mgkPillar6 from "../assets/figma-school/mgk-pillar-6.jpg";
import mgkPillar7 from "../assets/figma-school/mgk-pillar-7.jpg";
import mgkPillar8 from "../assets/figma-school/mgk-pillar-8.jpg";
import mgkPillar9 from "../assets/figma-school/mgk-pillar-9.jpg";
import mgkPillar10 from "../assets/figma-school/mgk-pillar-10.jpg";
import mgkGallery1 from "../assets/figma-school/mgk-gallery-1.jpg";
import mgkGallery2 from "../assets/figma-school/mgk-gallery-2.jpg";
import mgkGallery3 from "../assets/figma-school/mgk-gallery-3.jpg";
import mgkGallery4 from "../assets/figma-school/mgk-gallery-4.jpg";
import mgkCtaBgImg from "../assets/figma-school/mgk-cta-bg.jpg";

// ==========================================
// Figma Assets for khubchand-junior (Node 44:2288)
// ==========================================
import kbjcHeroBannerImg from "../assets/figma-school/kbjc-hero-banner.jpg";
import kbjcAboutLeftImg from "../assets/figma-school/kbjc-about-left.jpg";
import kbjcAboutRightImg from "../assets/figma-school/kbjc-about-right.jpg";
import kbjcFacilityClassrooms from "../assets/figma-school/kbjc-facility-classrooms.jpg";
import kbjcFacilitySeminar from "../assets/figma-school/kbjc-facility-seminar.jpg";
import kbjcFacilityLabs from "../assets/figma-school/kbjc-facility-labs.jpg";
import kbjcFacilityInfra from "../assets/figma-school/kbjc-facility-infra.jpg";
import kbjcGallery1 from "../assets/figma-school/kbjc-gallery-1.jpg";
import kbjcGallery2 from "../assets/figma-school/kbjc-gallery-2.jpg";
import kbjcGallery3 from "../assets/figma-school/kbjc-gallery-3.jpg";
import kbjcGallery4 from "../assets/figma-school/kbjc-gallery-4.jpg";
import kbjcGallery5 from "../assets/figma-school/kbjc-gallery-5.jpg";
import kbjcGallery6 from "../assets/figma-school/kbjc-gallery-6.jpg";
import kbjcGallery7 from "../assets/figma-school/kbjc-gallery-7.jpg";
import kbjcGallery8 from "../assets/figma-school/kbjc-gallery-8.jpg";
import kbjcCtaBgImg from "../assets/figma-school/kbjc-cta-bg.jpg";

// ==========================================
// Figma Assets for onkarlal-high (Node 44:2506)
// ==========================================
import onkHeroBannerImg from "../assets/figma-school/onk-hero-banner.jpg";
import onkAboutLeftImg from "../assets/figma-school/onk-about-left.jpg";
import onkAboutRightImg from "../assets/figma-school/onk-about-right.jpg";
import onkGallery1 from "../assets/figma-school/onk-gallery-1.jpg";
import onkGallery2 from "../assets/figma-school/onk-gallery-2.jpg";
import onkGallery3 from "../assets/figma-school/onk-gallery-3.jpg";
import onkGallery4 from "../assets/figma-school/onk-gallery-4.jpg";
import onkGallery5 from "../assets/figma-school/onk-gallery-5.jpg";
import onkGallery6 from "../assets/figma-school/onk-gallery-6.jpg";
import onkCtaBgImg from "../assets/figma-school/onk-cta-bg.jpg";

// ==========================================
// Figma Assets for mg-hindi-primary (Node 44:1012)
// ==========================================
import mghpHeroBannerImg from "../assets/figma-school/mghp-hero-banner.jpg";
import mghpAboutLeftImg from "../assets/figma-school/mghp-about-left.jpg";
import mghpAboutRightImg from "../assets/figma-school/mghp-about-right.jpg";
import mghpFacility1 from "../assets/figma-school/mghp-facility-1.jpg";
import mghpFacility2 from "../assets/figma-school/mghp-facility-2.jpg";
import mghpFacility3 from "../assets/figma-school/mghp-facility-3.jpg";
import mghpFacility4 from "../assets/figma-school/mghp-facility-4.jpg";
import mghpGallery1 from "../assets/figma-school/mghp-gallery-1.jpg";
import mghpGallery2 from "../assets/figma-school/mghp-gallery-2.jpg";
import mghpGallery3 from "../assets/figma-school/mghp-gallery-3.jpg";
import mghpGallery4 from "../assets/figma-school/mghp-gallery-4.jpg";
import mghpGallery5 from "../assets/figma-school/mghp-gallery-5.jpg";
import mghpGallery6 from "../assets/figma-school/mghp-gallery-6.jpg";
import mghpCtaBgImg from "../assets/figma-school/mghp-cta-bg.jpg";

// ==========================================
// Figma Assets for mg-junior-college (Node 44:1262)
// ==========================================
import mgjcHeroBannerImg from "../assets/figma-school/mgjc-hero-banner.jpg";
import mgjcAboutLeftImg from "../assets/figma-school/mgjc-about-left.jpg";
import mgjcAboutRightImg from "../assets/figma-school/mgjc-about-right.jpg";
import mgjcFacilityClassrooms from "../assets/figma-school/mgjc-facility-classrooms.jpg";
import mgjcFacilitySeminar from "../assets/figma-school/mgjc-facility-seminar.jpg";
import mgjcFacilityLabs from "../assets/figma-school/mgjc-facility-labs.jpg";
import mgjcGallery1 from "../assets/figma-school/mgjc-gallery-1.jpg";
import mgjcGallery2 from "../assets/figma-school/mgjc-gallery-2.jpg";
import mgjcGallery3 from "../assets/figma-school/mgjc-gallery-3.jpg";
import mgjcGallery4 from "../assets/figma-school/mgjc-gallery-4.jpg";
import mgjcGallery5 from "../assets/figma-school/mgjc-gallery-5.jpg";
import mgjcCtaBgImg from "../assets/figma-school/mgjc-cta-bg.jpg";

// ==========================================
// Figma Assets for gajanan-high (Node 44:1470)
// ==========================================
import gmhHeroBannerImg from "../assets/figma-school/gmh-hero-banner.jpg";
import gmhAboutLeftImg from "../assets/figma-school/gmh-about-left.jpg";
import gmhAboutRightImg from "../assets/figma-school/gmh-about-right.jpg";
import gmhGallery1 from "../assets/figma-school/gmh-gallery-1.jpg";
import gmhGallery2 from "../assets/figma-school/gmh-gallery-2.jpg";
import gmhGallery3 from "../assets/figma-school/gmh-gallery-3.jpg";
import gmhGallery4 from "../assets/figma-school/gmh-gallery-4.jpg";
import gmhGallery5 from "../assets/figma-school/gmh-gallery-5.jpg";
import gmhGallery6 from "../assets/figma-school/gmh-gallery-6.jpg";
import gmhGallery7 from "../assets/figma-school/gmh-gallery-7.jpg";
import gmhGallery8 from "../assets/figma-school/gmh-gallery-8.jpg";
import gmhGallery9 from "../assets/figma-school/gmh-gallery-9.jpg";
import gmhGallery10 from "../assets/figma-school/gmh-gallery-10.jpg";
import gmhGallery11 from "../assets/figma-school/gmh-gallery-11.jpg";
import gmhCtaBgImg from "../assets/figma-school/gmh-cta-bg.jpg";

// Common Shared Figma Assets
import mgCtaBgImg from "../assets/figma-school/mg-cta-bg.jpg";
import card1Svg from "../assets/figma-school/card1-illustration.svg";
import card2Svg from "../assets/figma-school/card2-illustration.svg";
import card3Svg from "../assets/figma-school/card3-illustration.svg";
import card4Svg from "../assets/figma-school/card4-illustration.svg";

interface SchoolDetailPageProps {
  schoolId?: string | null;
}

const SchoolDetailPage: React.FC<SchoolDetailPageProps> = ({ schoolId }) => {
  // Normalize school ID from prop or window location hash
  const normalizeId = (raw: string | null | undefined): string => {
    if (!raw) return "mg-high-school";
    const clean = raw.toLowerCase().replace(/^#/, "").replace(/^school\//, "").trim();
    if (
      clean.includes("gajanan") ||
      clean === "gajanan-high"
    ) {
      return "gajanan-high";
    }
    if (
      clean === "mg-junior-college" ||
      clean === "mg-junior" ||
      clean === "centennial-junior" ||
      (clean.includes("centennial") && clean.includes("junior")) ||
      (clean.includes("sindhu") && clean.includes("junior") && !clean.includes("khubchand") && !clean.includes("english"))
    ) {
      return "mg-junior-college";
    }
    if (
      clean.includes("hindi-primary") ||
      clean.includes("hindi primary") ||
      clean.includes("hindi") ||
      clean === "mg-hindi-primary"
    ) {
      return "mg-hindi-primary";
    }
    if (
      clean.includes("onkarlal") ||
      clean === "onkarlal-high"
    ) {
      return "onkarlal-high";
    }
    if (
      clean.includes("khubchand-junior") ||
      clean.includes("khubchand junior") ||
      (clean.includes("khubchand") && clean.includes("junior")) ||
      clean === "kb-junior" ||
      clean === "kbjc"
    ) {
      return "khubchand-junior";
    }
    if (
      clean.includes("kindergarten") ||
      clean === "mg-kindergarten" ||
      clean.includes("kinder garten")
    ) {
      return "mg-kindergarten";
    }
    if (
      clean.includes("english-primary") ||
      clean.includes("junior-college") ||
      clean === "mg-english" ||
      clean.includes("english primary")
    ) {
      return "mg-english-primary";
    }
    if (clean.includes("high-school") || clean === "mg-high") {
      return "mg-high-school";
    }
    return clean || "mg-high-school";
  };

  const [currentId, setCurrentId] = useState<string>(() => {
    if (schoolId) return normalizeId(schoolId);
    return normalizeId(window.location.hash);
  });

  const [selectedGalleryImg, setSelectedGalleryImg] = useState<string | null>(null);
  const [currentFeatureIndex, setCurrentFeatureIndex] = useState(0);

  useEffect(() => {
    if (schoolId) {
      setCurrentId(normalizeId(schoolId));
    }
  }, [schoolId]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.toLowerCase().startsWith("#school/")) {
        setCurrentId(normalizeId(hash));
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setCurrentFeatureIndex(0);
  }, [currentId]);

  const school: SchoolDetail = getSchoolById(currentId);
  const isMgHighSchool = currentId === "mg-high-school";
  const isMgEnglishPrimary = currentId === "mg-english-primary";
  const isMgKindergarten = currentId === "mg-kindergarten";
  const isKhubchandJunior = currentId === "khubchand-junior";
  const isOnkarlalHigh = currentId === "onkarlal-high";
  const isMgHindiPrimary = currentId === "mg-hindi-primary";
  const isMgJuniorCollege = currentId === "mg-junior-college";
  const isGajananHigh = currentId === "gajanan-high";

  // 10 NEP Pillars for Mahatma Gandhi Kindergarten School (Node 44:1992)
  const kindergartenPillars = [
    {
      title: "1.Social and Emotional Development",
      image: mgkPillar1,
      description:
        "We believe in nurturing well-rounded individuals. Our cIn kindergarten, fostering social and emotional skills is vital for building a strong foundation for future relationships. Children learn to navigate group dynamics through structured activities that promote cooperation, such as group projects and team games. They are guided in understanding different perspectives, helping them to develop empathy and conflict resolution skills. Daily routines provide opportunities for children to practice self-regulation, such as taking turns and managing frustration. Teachers also create a safe environment where children can express their emotions freely, supporting their emotional intelligence.urriculum goes beyond textbooks, focusing on character development, values, and practical skills.",
    },
    {
      title: "2. Cognitive Development",
      image: mgkPillar2,
      description:
        "Cognitive development in kindergarten involves nurturing curiosity and encouraging critical thinking through exploration. Children engage in thematic units that integrate subjects such as math, science, and literacy. For example, a unit on nature might involve outdoor exploration, counting leaves, and storytelling about plants and animals. Puzzles and strategy games are incorporated to enhance problem-solving skills. Children are encouraged to hypothesize, test their ideas, and reflect on outcomes, cultivating a mindset of inquiry and experimentation that lays the groundwork for lifelong learning.",
    },
    {
      title: "3. Language and Literacy Development",
      image: mgkPillar3,
      description:
        "Language and literacy development in kindergarten emphasizes phonemic awareness and vocabulary building through interactive and engaging methods. Storytime is not just about listening; children participate in predicting story outcomes and discussing characters,enhancingcomprehension skills.They engage in language-rich activities such as rhyming, word games, and storytelling, which help develop both oral and written communication skills. Writing centers allow children to explore their creativity through journaling, labeling drawings, and composing simple sentences,reinforcing their understanding of written language.",
    },
    {
      title: "4. Physical Development",
      image: mgkPillar4,
      description:
        "Physical development encompasses both fine and gross motor skills, which are crucial for overall health and learning. Children engage in daily physicalactivities that promote coordination, balance, and strength, such as running, jumping, and climbing. Fine motor skills are refined through arts and crafts, cooking activities, and building projects, which require precision and control. Outdoor play is emphasized, allowing children to explore their environment and develop their sensory awareness. Programs may include yoga and movement activities, promoting body awareness and mindfulness",
    },
    {
      title: "5. Creativity and Imagination",
      image: mgkPillar5,
      description:
        "Creativity is a central theme in kindergarten, where children. are encouraged to express themselves through various art forms. They engage in dramatic play, where they can enac stories and scenarios, fostering imagination and language skills. Music and movement activities introduce rhythm and melody, allowing children to express their feelings and creativity through song and dance. Collaborative art projects encourage teamwork and creative expression, while exposure to different cultural art forms broadens their appreciation for diversity in creativity.",
    },
    {
      title: "6. Social Skills Through Play",
      image: mgkPillar6,
      description:
        "Play is integral to developing social skills in kindergarten. Through cooperative games and structured playtime, children learn to collaborate, negotiate, and respect others’ opinions. Teachers facilitate discussions about sharing, taking turns, and resolving conflicts in a constructive manner. Role-playing exercises help children practice social scenarios, enhancing their ability to navigate complex social situations. Additionally, inclusive play encourages children to appreciate differences among peers, fostering a sense of belonging and community within the classroom..",
    },
    {
      title: "7. Parental Involvement",
      image: mgkPillar7,
      description:
        "Active parental involvement enhances the kindergarten experience for children. Regular communication between teachers and parents includes updates on classroom activities, development milestones, and suggestions for home activities. Workshops are offered to equip parents with tools and strategies to support their child’s learning journey at home. Family events, such as open houses and curriculum nights, provide opportunities for parents to engage with educators and learn about the school’s approach to early childhood education. This partnership between home and school is vital for reinforcing learning and supporting children’s development.",
    },
    {
      title: "8. Assessment and Individual Growth",
      image: mgkPillar8,
      description:
        "Assessment in kindergarten is conducted through ongoing observations and informal assessments that focus on children’s progress across various domains. Teachers use checklists and portfolios to track individual growth, allowing them to tailor instruction to meet each child’s unique needs. Feedback is provided in a positive and constructive manner, highlighting strengths and areas for improvement. This approach encourages a growth mindset, where children are motivated to embrace challenges and celebrate their achievements, fostering a love for learning",
    },
    {
      title: "9. Integration of Technology",
      image: mgkPillar9,
      description:
        "While hands-on learning is emphasized, technology is also integrated into the kindergarten curriculum in age appropriate ways. Interactive educational software and apps can support literacy and math skills, providing children with engaging tools to enhance their learning experience. Smartboards and tablets may be used for interactive storytelling and educational games, fostering digital literacy from an early age. Technology is introduced as a complement to traditional learning, helping children develop 21st-century skills necessary for their future.",
    },
    {
      title: "10. Cultural Awareness and Diversity",
      image: mgkPillar10,
      description:
        "Kindergarten programs often include activities that promote cultural awareness and celebrate diversity. Children are exposed to different cultures through stories, music, food, and celebrations of various holidays. Discussions about differences and similarities among peers encourage respect and understanding. By exploring diverse perspectives, children learn to appreciate and celebrate individuality, fostering a sense of belonging for all students.",
    },
  ];

  // Activities for Mahatma Gandhi Kindergarten School (Frame 208, 210, 209, 211)
  const kindergartenActivitiesCol1 = [
    {
      title: "Garden Day",
      description:
        "Kindergarten programs often include activities that promote cultural awareness and celebrate diversity. Children are exposed to different cultures through stories, music, food, and celebrations of various holidays. Discussions about differences and similarities among peers encourage respect and understanding. By exploring diverse perspectives, children learn to appreciate and celebrate individuality, fostering a sense of belonging for all students.",
    },
    {
      title: "Creative Arts",
      description:
        "Art projects, like painting with natural materials or crafting with recycled items, encourage creativity and self-expression, helping children to articulate their thoughts and ideas visually.",
    },
  ];

  const kindergartenActivitiesCol2 = [
    {
      title: "Sensory Play",
      description:
        "Sensory play activities, such as exploring different textures with sand, water, and playdough, support fine motor development and sensory awareness.",
    },
    {
      title: "Storytelling & Music",
      description:
        "Storytelling sessions, where children take turns narrating their own stories or acting out characters, improve language skills and boost confidence in public speaking.\n\nIntegrating music and movement through songs and dance not only fosters rhythm and coordination but also promotes a love for learning through playful expression.\n\nOverall, these diverse activities create a dynamic learning environment that supports social, emotional, and intellectual growth in young learners, laying a strong foundation for their future education.",
    },
  ];

  // Gallery for Kindergarten (image 60, 61, 64, 63)
  const kindergartenGallery = [
    { src: mgkGallery1, alt: "Kindergarten Activity 1" },
    { src: mgkGallery2, alt: "Kindergarten Activity 2" },
    { src: mgkGallery3, alt: "Kindergarten Activity 3" },
    { src: mgkGallery4, alt: "Kindergarten Activity 4" },
  ];

  // Facilities for Khubchand Bajaj Junior College (Node 44:2288)
  const kbjcFacilitiesTop = [
    {
      id: "classrooms",
      title: "Classrooms:",
      image: kbjcFacilityClassrooms,
      description:
        "Our classrooms are thoughtfully designed to foster a positive and productive learning environment, ensuring both comfort and engagement for the students. With modern facilities and an interactive setup, we aim to create spaces where students feel motivated, focused, and inspired to reach their full potential.",
    },
    {
      id: "seminar",
      title: "Seminar Holl:",
      image: kbjcFacilitySeminar,
      description:
        "Welcome to Khubchand Bajaj Junior College Seminar Hall, a state-of-the-art venue designed to accommodate a wide range of events, including conferences, seminars, workshops, and more. With ample space and modern amenities, our seminar hall offers an ideal setting for intellectual discussions, collaborative learning, and academic engagements, providing a comfortable and professional environment for all types of academic and extracurricular activities.",
    },
    {
      id: "laboratories",
      title: "Laboratories:",
      image: kbjcFacilityLabs,
      description:
        "We have well-equipped labs and laboratories that provide students with hands-on learning experiences, enhancing their understanding of theoretical concepts. Our facilities are designed to support a wide range of academic disciplines, ensuring that students have access to the tools and resources they need to excel in their studies and practical applications.",
    },
  ];

  const kbjcFacilityInfrastructure = {
    title: "Infrastructure",
    image: kbjcFacilityInfra,
    description:
      "Khubchand Bajaj Junior College, situated in Mankapur, Jaripatka, Nagpur, boasts a well-maintained and vibrant campus designed to foster an enriching academic environment. The infrastructure reflects a combination of modern facilities and an inviting ambiance, ensuring students have access to the resources they need for holistic development. Spacious Building: The college building stands out with its vibrant exterior design, symbolizing a dynamic and welcoming atmosphere for learners. Classrooms and Amenities:Equipped with state-of-the-art classrooms and teaching aids, the college provides an ideal setting for effective learning. Accessible Location: Located on WCL Road, the campus is easily accessible and well-connected to major parts of Nagpur.",
  };

  // Event Gallery for Khubchand Bajaj Junior College (8 photos: Nodes 44:2497 to 44:2505)
  const kbjcGallery = [
    { src: kbjcGallery1, alt: "KBJC Event photo 1" },
    { src: kbjcGallery2, alt: "KBJC Event photo 2" },
    { src: kbjcGallery3, alt: "KBJC Event photo 3" },
    { src: kbjcGallery4, alt: "KBJC Event photo 4" },
    { src: kbjcGallery5, alt: "KBJC Event photo 5" },
    { src: kbjcGallery6, alt: "KBJC Event photo 6" },
    { src: kbjcGallery7, alt: "KBJC Event photo 7" },
    { src: kbjcGallery8, alt: "KBJC Event photo 8" },
  ];

  // Event Gallery for Onkarlal Sindhu High School (6 photos: Nodes 44:2691 to 44:2696)
  const onkGallery = [
    { src: onkGallery1, alt: "Onkarlal High Event 1" },
    { src: onkGallery2, alt: "Onkarlal High Event 2" },
    { src: onkGallery3, alt: "Onkarlal High Event 3" },
    { src: onkGallery4, alt: "Onkarlal High Event 4" },
    { src: onkGallery5, alt: "Onkarlal High Event 5" },
    { src: onkGallery6, alt: "Onkarlal High Event 6" },
  ];

  // Facility cards for Mahatma Gandhi Centennial Sindhu Hindi Primary School (Node 44:1199)
  const mghpFacilities = [
    {
      title: "First Aid Facilities",
      image: mghpFacility1,
      description:
        "We are equipped with first aid facilities to respond promptly to any injuries or emergencies, ensuring students’ health and safety.",
    },
    {
      title: "Physical Skill Development",
      image: mghpFacility2,
      description:
        "Various physical activities are conducted regularly, helping students improve their physical skills and overall fitness.",
    },
    {
      title: "Celebration of Festivals",
      image: mghpFacility3,
      description:
        "We celebrate different festivals throughout the year to respect and honor various cultures, fostering unity, harmony, and traditional values among students.",
    },
    {
      title: "Government Facilities:",
      image: mghpFacility4,
      description:
        "We ensure every student benefits from government initiatives such as free books and mid-day meals, making education more accessible.",
    },
  ];

  // Event Gallery for Mahatma Gandhi Centennial Sindhu Hindi Primary School (Nodes 44:1093 to 44:1098)
  const mghpGallery = [
    { src: mghpGallery1, alt: "Hindi Primary Event 1" },
    { src: mghpGallery2, alt: "Hindi Primary Event 2" },
    { src: mghpGallery3, alt: "Hindi Primary Event 3" },
    { src: mghpGallery4, alt: "Hindi Primary Event 4" },
    { src: mghpGallery5, alt: "Hindi Primary Event 5" },
    { src: mghpGallery6, alt: "Hindi Primary Event 6" },
  ];

  // Facility cards for Mahatma Gandhi Centennial Sindhu Junior college (Node 44:1452)
  const mgjcFacilities = [
    {
      title: "Classrooms:",
      image: mgjcFacilityClassrooms,
      description:
        "Our classrooms are designed to foster a positive and productive learning environment and comfort to the students .",
    },
    {
      title: "Seminar Holl:",
      image: mgjcFacilitySeminar,
      description:
        "Welcome to Mahatma Gandhi junior college seminar Hall, a state of the art venue designed to accommodate a wide range of events, including conferences ,seminars, workshops etc with ample space",
    },
    {
      title: "Laboratories:",
      image: mgjcFacilityLabs,
      description:
        "We have well-equipped labs and laboratories that provide students with hands-on learning experiences, enhancing their understanding of theoretical concepts. Our facilities are designed to support a wide range of academic disciplines, ensuring that students have access to the tools and resources they need to excel in their studies and practical applications.",
    },
  ];

  // Event Gallery for Mahatma Gandhi Centennial Sindhu Junior college (5 photos: Nodes 44:1328 to 44:1332)
  const mgjcGallery = [
    { src: mgjcGallery1, alt: "Junior College Event 1" },
    { src: mgjcGallery2, alt: "Junior College Event 2" },
    { src: mgjcGallery3, alt: "Junior College Event 3" },
    { src: mgjcGallery4, alt: "Junior College Event 4" },
    { src: mgjcGallery5, alt: "Junior College Event 5" },
  ];

  // Event Gallery for Shri Gajanan Maharaj high-school (11 photos: Nodes 44:1536 to 44:1546, 44:1539, 44:1543)
  const gmhGallery = [
    { src: gmhGallery1, alt: "Gajanan Maharaj High School Event 1" },
    { src: gmhGallery2, alt: "Gajanan Maharaj High School Event 2" },
    { src: gmhGallery3, alt: "Gajanan Maharaj High School Event 3" },
    { src: gmhGallery4, alt: "Gajanan Maharaj High School Event 4" },
    { src: gmhGallery5, alt: "Gajanan Maharaj High School Event 5" },
    { src: gmhGallery6, alt: "Gajanan Maharaj High School Event 6" },
    { src: gmhGallery7, alt: "Gajanan Maharaj High School Event 7" },
    { src: gmhGallery8, alt: "Gajanan Maharaj High School Event 8" },
    { src: gmhGallery9, alt: "Gajanan Maharaj High School Event 9" },
    { src: gmhGallery10, alt: "Gajanan Maharaj High School Event 10" },
    { src: gmhGallery11, alt: "Gajanan Maharaj High School Event 11" },
  ];

  // Feature cards for High School (Node 44:737)
  const features: FigmaFeature[] =
    school.figmaFeatures && school.figmaFeatures.length > 0
      ? school.figmaFeatures
      : defaultFigmaFeatures;

  const featureSvgs = [card1Svg, card2Svg, card3Svg, card4Svg];

  const handlePrevFeature = () => {
    setCurrentFeatureIndex((prev) => (prev > 0 ? prev - 1 : Math.max(0, features.length - 1)));
  };

  const handleNextFeature = () => {
    setCurrentFeatureIndex((prev) => (prev < features.length - 1 ? prev + 1 : 0));
  };

  // Event cards for mg-high-school (Node 44:890, 44:896, 44:901)
  const highSchoolEventCards = [
    {
      title: "On 14th September 2024, parents and students performed Ganesha Aarti.",
      image: mgEventAartiImg,
      description:
        "They all wore traditional attire to adorn the Ganesha Aarti. Followed by Aarti there was HASYA KAVI SAMMELAN. The program was a huge success. Each participant’s presentation was a treat for the ears. Everyone enjoyed it. The cynosure of the show was the Presence of Miss. Dimpi Bajaj madam. (Principal) Mahatma Gandhi Centennial Sindhu High School. Winners were rewarded with cash prizes. Overall, the program was a huge success.",
      imgRadius: "rounded-[18px]",
    },
    {
      title: "Address to the girls by police staff regarding personal safety and social awareness on 28th August 2024.",
      image: mgEventPoliceImg,
      description:
        "Empowerment Through Awareness: Educating young women about personal safety, legal rights, and the resources available to them in case of any threats or emergencies. Promoting Confidence: Encouraging girls to speak out against harassment or abuse and equipping them with tools to build self-confidence in difficult situations.",
      imgRadius: "rounded-[26px]",
    },
    {
      title: "🏆HAT-TRICK OF SUCCESS🏆",
      image: mgEventNccImg,
      description:
        "The NCC Airwing troop of MGCS High School made history by clinching the “Best in Drill and Best Troop” awards for three consecutive annual training camps! Our cadets shone brightly, winning 20 medals across 6 events, and securing three trophies at CATC-615. Special mentions go to Cadet Naitik Jambhulkar for his Gold in the Quiz competition, Cadets Sejal Bawangad and Arushi Angalwar for their Gold and Silver in cross-country running, and Cadets Anushree Karmore and Swara Bokde for their Gold in the team drawing competition.",
      imgRadius: "rounded-[26px]",
    },
  ];

  // Event cards for mg-english-primary (Node 44:1753, 44:1767, 44:1760, 44:1773)
  const englishPrimaryEventCards = [
    {
      id: "eboard",
      title: "E-board facilities :",
      image: mgepEventEboardImg,
      description:
        "In a transformative step toward modernizing education, Mahatma Gandhi Centennial Sindhu English Primary High School and Junior Collegehas been offering E-board facilities to its students since the academic year 2023-2024. This initiative underscores the institution's commitment to leveraging technology to provide an enriched, interactive, and student-centric learning experience. Interactive Learning: E-boards support interactive presentations, quizzes, and activities, keeping students actively engaged, Students can directly interact with content through touch. Enhanced Multimedia Integration: Teachers can incorporate videos, animations, 3D models, and simulations into lessons to explain complex concepts effectively.",
      date: "2 January 2025",
      imgRadius: "rounded-[18px]",
    },
    {
      id: "spoken",
      title: "Spoken English Course :",
      image: mgepEventSpokenImg,
      description:
        "In a progressive move to enhance students communication skills, Mahatma Gandhi Centennial Sindhu English Primary High School and Junior Collegehas introduced a Spoken English course starting from the academic year 2024-2025. This initiative reflects the institutions commitment to equipping students with essential language skills to succeed in academics, careers, and global interactions. Focus on Fluency and Confidence: The course prioritizes improving students' ability to speak English confidently in various contexts, including public speaking, discussions, and interviews. Professional Guidance: The program is conducted by experienced language instructors, trained to cater to the diverse learning needs of students.",
      date: "18 December 2024",
      imgRadius: "rounded-[26px]",
    },
    {
      id: "ai",
      title: "Artificial Intelligence (AI) course:",
      image: mgepEventAiImg,
      description:
        "Mahatma Gandhi Centennial Sindhu English Primary High School and Junior College has taken a significant step forward in embracing the future of education by introducing an Artificial Intelligence (Al) course starting from the academic year2023-2024. This forward-thinking initiative places the institution at the forefront of modern educational trends, preparing its students for a world increasingly driven by technology and innovation. Building Future- Ready Skills: The course aims to equip students with essential skills in artificial intelligence, including machine learning, natural language processing, and robotics, fostering their ability to navigate and contribute to the Al-driven landscape of the 21st century.",
      date: "2 January 2025",
      imgRadius: "rounded-[18px]",
    },
    {
      id: "fluency",
      title: "Fluency is also a major focus in spoken English courses",
      image: mgepEventFluencyImg,
      description:
        "Activities designed to encourage spontaneous speech help students become more comfortable speaking English without hesitation. These activities often include impromptu speeches, quick-thinking exercises, and conversational practice with peers. Over time, students develop the ability to speak more smoothly and naturally, reducing the fear of making mistakes. Comprehension skills are equally important and are honed through listening exercises that expose students to various English accents and speech patterns. These exercises might involve listening to audio recordings, watching videos, or interacting with native speakers. By improving their listening skills, students can better understand spoken English in different contexts, which is crucial for effective communication",
      date: "18 December 2024",
      imgRadius: "rounded-[26px]",
    },
  ];

  // Top Facilities for mg-english-primary (Node 44:1779 to 44:1782)
  const englishPrimaryFacilities = [
    { image: mgepFacility1, alt: "School courtyard and assembly area" },
    { image: mgepFacility2, alt: "School botanical garden and green area" },
    { image: mgepFacility3, alt: "Interactive smart classroom display board" },
    { image: mgepFacility4, alt: "Science laboratory practical session" },
  ];

  // Parents Testimonials for mg-english-primary (Node 44:1883)
  const englishPrimaryTestimonials = [
    {
      quote:
        "My buying experience is so nice,\nand received me very politely.\nRiding experience is also very\ngood. Very good performance. I\nnever experienced such a kind of\nperformance. Very good service.",
      name: "Karan",
      date: "1 week ago",
      avatar: mgepAvatarKaran,
    },
    {
      quote:
        "I love my e-bike and the customer\nservice is excellent. They respond\nin a timely manner with loads of\ninformation about e-bikes,\naccessories and maintenance\ninformation.",
      name: "Catherine",
      date: "10 days ago",
      avatar: mgepAvatarCatherine,
    },
    {
      quote:
        "Visited to EO store. Product is\ngood, particularly welds, looked\nneat. My wife and I took small test\nride in their parking lot area. We\nbought two bikes with\ncustomization after the staff went\nover all the options. Very satished.",
      name: "Peter",
      date: "2 weeks ago",
      avatar: mgepAvatarPeter,
    },
  ];

  // Beyond Academics Gallery for mg-english-primary (Node 44:1980 to 44:1991)
  const englishPrimaryBeyondAcademics = [
    mgepBeyond1,
    mgepBeyond2,
    mgepBeyond3,
    mgepBeyond4,
    mgepBeyond5,
    mgepBeyond6,
    mgepBeyond7,
    mgepBeyond8,
  ];

  // Gallery images for High School (Node 44:906 to 44:911)
  const highSchoolGallery = [
    mgGallery1,
    mgGallery2,
    mgGallery3,
    mgGallery4,
    mgGallery5,
    mgGallery6,
  ];

  // Resolve active data based on current school
  const activeHeroImage = isGajananHigh
    ? gmhHeroBannerImg
    : isMgJuniorCollege
    ? mgjcHeroBannerImg
    : isMgHindiPrimary
    ? mghpHeroBannerImg
    : isOnkarlalHigh
    ? onkHeroBannerImg
    : isKhubchandJunior
    ? kbjcHeroBannerImg
    : isMgKindergarten
    ? mgkHeroBannerImg
    : isMgEnglishPrimary
    ? mgepHeroBannerImg
    : isMgHighSchool
    ? mgHeroBannerImg
    : school.image;

  const activeAboutLeft = isGajananHigh
    ? gmhAboutLeftImg
    : isMgJuniorCollege
    ? mgjcAboutLeftImg
    : isMgHindiPrimary
    ? mghpAboutLeftImg
    : isOnkarlalHigh
    ? onkAboutLeftImg
    : isKhubchandJunior
    ? kbjcAboutLeftImg
    : isMgKindergarten
    ? mgkAboutLeftImg
    : isMgEnglishPrimary
    ? mgepAboutLeftImg
    : mgAboutLeftImg;

  const activeAboutRight = isGajananHigh
    ? gmhAboutRightImg
    : isMgJuniorCollege
    ? mgjcAboutRightImg
    : isMgHindiPrimary
    ? mghpAboutRightImg
    : isOnkarlalHigh
    ? onkAboutRightImg
    : isKhubchandJunior
    ? kbjcAboutRightImg
    : isMgKindergarten
    ? mgkAboutRightImg
    : isMgEnglishPrimary
    ? mgepAboutRightImg
    : mgAboutRightImg;

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Plus_Jakarta_Sans',sans-serif] text-slate-800 antialiased selection:bg-blue-100 selection:text-blue-900 overflow-x-clip w-full max-w-full">
      {/* 1. Global TopBar and MainHeader */}
      <TopBar
        location={school.address || school.location}
        email={school.email}
        phone={school.phone}
      />
      <NavBar schoolId={currentId} />

      {/* 2. CINEMATIC FULL-WIDTH HERO SECTION: Edge-to-edge campus banner with overlaid content */}
      <section className="w-full relative overflow-hidden bg-slate-900 min-h-[440px] sm:min-h-[500px] lg:min-h-[580px] xl:min-h-[640px] flex flex-col justify-end">
        {/* Campus Background Image - Edge-to-edge with zero side spacing */}
        <img
          src={activeHeroImage}
          alt={school.name}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Gradient Scrims: Soft top vignette + Gentle bottom gradient for crystal readability without dimming the image */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent z-10 pointer-events-none" />

        {/* Overlaid Content at the bottom: Aligned with the standard page container */}
        <div className="relative z-20 w-full pb-8 sm:pb-12 lg:pb-14 pt-24 sm:pt-28">
          <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
              {/* Left Column: Heading 1 in crisp white with drop shadow */}
              <div className="lg:col-span-7 xl:col-span-8">
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] xl:text-[48px] font-bold text-white tracking-tight leading-[1.16] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] font-['Plus_Jakarta_Sans',sans-serif]">
                    {isGajananHigh ? (
                      <>
                        Shri Gajanan Maharaj
                        <br className="hidden sm:inline" />
                        high-school
                      </>
                    ) : isMgJuniorCollege ? (
                      <>
                        Mahatma Gandhi Centennial
                        <br className="hidden sm:inline" />
                        Sindhu Junior college
                      </>
                    ) : isMgHindiPrimary ? (
                      <>
                        Mahatma Gandhi Centennial Sindhu
                        <br className="hidden sm:inline" />
                        Hindi Primary School.
                      </>
                    ) : isOnkarlalHigh ? (
                      <>
                        Onkarlal Sindhu
                        <br className="hidden sm:inline" />
                        High School.
                      </>
                    ) : isKhubchandJunior ? (
                      <>
                        Khubchand Bajaj
                        <br className="hidden sm:inline" />
                        Junior College.
                      </>
                    ) : isMgKindergarten ? (
                      <>
                        Mahatma Gandhi
                        <br className="hidden sm:inline" />
                        Kindergarten School.
                      </>
                    ) : isMgEnglishPrimary ? (
                      <>
                        Mahatma Gandhi Centennial
                        <br className="hidden sm:inline" />
                        Sindhu English Primary High
                        <br className="hidden sm:inline" />
                        school &amp; Junior College
                      </>
                    ) : (
                      school.figmaHeadline || school.name
                    )}
                  </h1>
                </div>

                {/* Right Column: Hero Subtext and Call to Action */}
                <div className="lg:col-span-5 xl:col-span-4 flex flex-col justify-end items-start gap-4 sm:gap-5">
                  <p className="text-white/90 text-sm sm:text-base leading-relaxed text-left max-w-sm font-['Plus_Jakarta_Sans',sans-serif] drop-shadow-[0_1px_5px_rgba(0,0,0,0.9)]">
                    Our school provides dynamic environment that{" "}
                    <br className="hidden sm:inline" />
                    empowers students to new heights.
                  </p>

                  {/* Action Buttons Row */}
                  <div className="flex items-center gap-3">
                    <a
                      href="#about-section"
                      className="h-10 px-6 rounded-full bg-[#073c96] hover:bg-[#052b6b] text-white text-[12px] sm:text-[13px] font-semibold tracking-wide flex items-center justify-center transition-all shadow-lg hover:shadow-xl active:scale-95"
                    >
                      Explore More
                    </a>

                    <a
                      href="#about-section"
                      aria-label="Scroll to about section"
                      className="w-10 h-10 rounded-full border border-white/50 bg-black/30 backdrop-blur-xs hover:border-white hover:bg-black/50 flex items-center justify-center transition-all cursor-pointer shadow-lg active:scale-95"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-[#38bdf8] shadow-[0_0_8px_rgba(56,189,248,0.9)]" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
      </section>

      {/* 3. FIGMA ABOUT SECTION */}
      <section id="about-section" className="w-full bg-white py-14 sm:py-20">
        <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Dark Navy Card & Staggered Student Images */}
            <div className={`lg:col-span-5 flex flex-col gap-8 ${isGajananHigh || isMgJuniorCollege ? "lg:order-2" : ""}`}>
              <div className="bg-[#122336] rounded-xl p-8 sm:p-10 shadow-lg relative overflow-hidden text-white border border-slate-800">
                <span className="text-[11px] font-semibold tracking-[0.2em] text-[#cbd5e1] uppercase">
                  ABOUT
                </span>
                <h2 className="font-['Newsreader',serif] text-2xl sm:text-[30px] text-white font-normal leading-snug mt-3">
                  Unleash students possibilities with us
                </h2>
              </div>

              {/* Staggered Images Grid */}
              <div className="relative pt-2 pb-4 overflow-hidden sm:overflow-visible">
                <div className="flex items-end gap-3 sm:gap-4 relative z-10 max-w-full">
                  <div className="w-[45%] max-w-[208px] sm:w-52 h-48 sm:h-64 rounded-xl overflow-hidden shadow-md border-2 border-white bg-slate-200 shrink-0">
                    <img
                      src={activeAboutLeft}
                      alt="Students interacting on campus"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="w-[50%] max-w-[256px] sm:w-64 h-56 sm:h-72 rounded-xl overflow-hidden shadow-lg border-2 border-white bg-slate-200 -mt-8 sm:-mt-12 shrink-0">
                    <img
                      src={activeAboutRight}
                      alt="Students in classroom learning"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Decorative Crosslines SVG */}
                <div className="absolute -top-4 right-0 sm:-right-4 w-28 h-28 opacity-15 pointer-events-none z-0">
                  <svg viewBox="0 0 100 100" fill="none" stroke="#073c96" strokeWidth="2">
                    <line x1="0" y1="20" x2="100" y2="20" />
                    <line x1="0" y1="50" x2="100" y2="50" />
                    <line x1="0" y1="80" x2="100" y2="80" />
                    <line x1="20" y1="0" x2="20" y2="100" />
                    <line x1="50" y1="0" x2="50" y2="100" />
                    <line x1="80" y1="0" x2="80" y2="100" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Right Column: Verbatim Narrative Text */}
            <div className={`lg:col-span-7 space-y-6 ${isGajananHigh || isMgJuniorCollege ? "lg:order-1" : ""}`}>
              {isGajananHigh ? (
                <div className="space-y-6">
                  {/* Heading with green line (Frame 129: 44:1533) */}
                  <div className="mb-6">
                    <h2 className="text-3xl sm:text-4xl lg:text-[36px] font-extrabold text-[#0f172a] tracking-tight">
                      About Us
                    </h2>
                    <div className="w-[291px] max-w-full h-[3px] bg-[#10b981] mt-2.5 rounded-full" />
                  </div>
                  <p className="text-[#475569] text-base sm:text-lg lg:text-[20px] font-medium leading-[34px]">
                    Shri Gajanan Maharaj high-school, Bhorgad, Taluka -catholic, run bay sondhu education Society, Jaripatka Nagpur, Was established in the year 1991 and is affiliated to maharashtra state board of secondary education, Pune. The school attracts students from all nearby villages because of its highly equipped campus, emphasis and ensures steady involvement of its students through constant, formal & informal interactions which has enabled the school to secure 3rd position in mukhyamantri majhi Shala sunder Shala, at Taluka level in the year 2023-24 and secured 2nd Position in mukhyamantri majhi shala sunder shala, at Taluka level in the year 2024-25.
                  </p>
                  <p className="text-[#475569] text-base sm:text-lg lg:text-[20px] font-medium leading-[34px]">
                    The school is enriched with well qualified and experienced teachers. Apart from standing out in academics, school regularly organizes co-curricular &amp; extra-curricular activities to impart necessary training through project model exhibition, Competitions, workshops, sports and games.
                  </p>
                </div>
              ) : isMgJuniorCollege ? (
                <div className="space-y-6">
                  {/* Heading with green line (Frame 129: 44:1325) */}
                  <div className="mb-6">
                    <h2 className="text-3xl sm:text-4xl lg:text-[36px] font-extrabold text-[#0f172a] tracking-tight">
                      About Us
                    </h2>
                    <div className="w-[291px] max-w-full h-[3px] bg-[#10b981] mt-2.5 rounded-full" />
                  </div>
                  <p className="text-[#475569] text-base sm:text-lg lg:text-[20px] font-medium leading-[34px]">
                    Established in 2007, Mahatma Gandhi Centennial Sindhu Junior College has been a cornerstone of quality education in the heart of Nagpur. With a commitment to academic excellence, the college has continually grown over the years, nurturing young minds and empowering students to reach their full potential. Located in Jaripatka, Nagpur, our institution offers robust educational experience, blending traditional values with modern pedagogy. We pride ourselves on fostering a holistic learning environment, where students are encouraged not only to excel academically but also to develop the skills necessary for personal growth and societal contribution.
                  </p>
                  <p className="text-[#475569] text-base sm:text-lg lg:text-[20px] font-medium leading-[34px]">
                    Since its inception, the college has witnessed steady growth, expanding its facilities, infrastructure, and faculty base. Our dedicated team of educators ensures that each student received personalized attention, preparing them for higher education and future professional endeavors. Our diverse curriculum caters to the needs of students from various academic streams, helping them achieve success in their chosen fields.
                  </p>
                  <p className="text-[#475569] text-base sm:text-lg lg:text-[20px] font-medium leading-[34px]">
                    At Mahatma Gandhi Centennial Sindhu Junior College, we are committed to upholding the values of integrity, discipline, and service as espoused by the Father of the Nation, Mahatma Gandhi. We continue to strive toward educational excellence, contributing to the development of the local community and shaping the leaders of tomorrow. Join us as we are embark on a journey of learning, growth, and empowerment.
                  </p>
                </div>
              ) : isMgHindiPrimary ? (
                <div className="space-y-6">
                  <p className="text-[#475569] text-base sm:text-lg lg:text-[20px] font-medium leading-[34px]">
                    Sindhu Education Society was established in July 1952 with the vision of providing quality education and contributing to the overall development of the community. Under this organization, various educational initiatives were launched, including the foundation of several schools and institutions aimed at offering accessible and quality learning opportunities.
                  </p>
                  <p className="text-[#475569] text-base sm:text-lg lg:text-[20px] font-medium leading-[34px]">
                    In 1974, Mahatma Gandhi Sentinel Sindhu Hindi Primary School was inaugurated, offering education from Class 1 to 4. Initially, the school provided lower-level education with a focus on the Hindi medium, gradually transitioning to include English medium education to meet the evolving needs of students and equip them with a global outlook while preserving the rich cultural heritage of the region. This initiative marked an important milestone in the growth of educational offerings under the Sindhu Education Society.
                  </p>
                </div>
              ) : isOnkarlalHigh ? (
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl lg:text-[20px] font-semibold text-[#0f172a] leading-snug">
                    About Us:
                  </h3>
                  <p className="text-[#475569] text-base sm:text-lg lg:text-[20px] font-medium leading-[34px]">
                    We are here to make a difference, We are here to support big dreams and bright ideas. We are here to provide best education to the students We our Onkarlal Sindhu High school Jaripatka Nagpur. Established in 1952
                  </p>
                  <p className="text-[#475569] text-base sm:text-lg lg:text-[20px] font-medium leading-[34px]">
                    Our school embarked on transformative journey committed to providing holistic high quality education with steadfast focus on nurturing academic excellence. The institution continues to flourish,nourish offering best education to the students. Onkarlal Sindhu High school shaping students to preparing future ready learner’s and empowering students to lead with Confidence Education is the most powerful weapon which you can use to change the world. So we continue to strive towards educational excellence
                  </p>
                  <p className="text-[#475569] text-base sm:text-lg lg:text-[20px] font-medium leading-[34px]">
                    So Join us to the journey of Learning,growth, Success and make your Children’s future Bright. The school is a proud recipient of numerous awards and Honors with our co-founder late Shri K.C Bajaj Sir who was adjudged the Best Teacher Award by the government of Maharashtra in the year 1977.
                  </p>
                  <p className="text-[#475569] text-base sm:text-lg lg:text-[20px] font-medium leading-[34px]">
                    The institution which started modestly is now group of Elite Institutions The Sindhu Education Society has worked relentlessly towards realising its dreams of offering education to the back ward Region from class 5 to 10
                  </p>
                  <p className="text-[#475569] text-base sm:text-lg lg:text-[20px] font-medium leading-[34px]">
                    The school is enriched with well qualified and experienced teachers. Apart from standing out in academics, school regularly organizes co-curricular &amp; extra-curricular activities to impart necessary training through project model exhibition, Competitions, workshops, sports and games.
                  </p>
                </div>
              ) : isKhubchandJunior ? (
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl lg:text-[20px] font-semibold text-[#0f172a] leading-snug">
                    Khubchand Bajaj Junior College:
                    <br />
                    Shaping the Future Since 2007
                  </h3>
                  <p className="text-[#475569] text-base sm:text-lg lg:text-[20px] font-medium leading-[34px]">
                    Every student receives personalized attention, paving the way for academic and professional achievements. Beyond academics, we focus on holistic development by encouraging students to participate in extracurricular activities, leadership programs, and community initiatives. Our mission is to nurture well-rounded individuals who are prepared to make meaningful contributions to society.
                  </p>
                  <p className="text-[#475569] text-base sm:text-lg lg:text-[20px] font-medium leading-[34px]">
                    Khubchand Bajaj Junior College is more than an institution; it is a thriving community where learning, growth, and empowerment come together. We invite you to join us in shaping a brighter future—one student at a time.
                  </p>
                </div>
              ) : isMgKindergarten ? (
                <div className="space-y-6">
                  <p className="text-[#475569] text-base sm:text-lg lg:text-[20px] font-medium leading-[34px]">
                    Sindhu Education Society’s glorious journey from humble beginnings to a premier educational institution in north Nagpur. Established on 1st July 1952, Sindhu Education Society was the brainchild of a colossal visionary and an ideal educationist. Shri K.C. Bajaj and his three brothers came to India from Pakistan at the time of partition.
                  </p>
                  <p className="text-[#475569] text-base sm:text-lg lg:text-[20px] font-medium leading-[34px]">
                    What began as a small institute with just two rooms, a handful of students, and K.C. Bajaj and his brothers as teachers, administrators, and everything else in Maskasath has now grown into a sprawling campus with a serene ambience for learning in Jaripatka. Over the years, it has flourished into several institutions under its wing, including Mahatma Gandhi Centennial Sindhu Kindergarten School, providing a strong foundation for young learners, and contributing to its rich educational legacy.
                  </p>
                  <div className="pt-2 text-[#475569] text-base sm:text-lg lg:text-[20px] font-medium leading-[34px]">
                    <span className="font-semibold text-[#0f172a]">Learning Programs</span> Pre-Nursery
                    <br />
                    (2-3 years)
                    <br />
                    Nursery KG I
                    <br />
                    (4–5 years) KG II
                    <br />
                    (5–6 years)
                  </div>
                </div>
              ) : isMgEnglishPrimary ? (
                <p className="text-[#475569] text-lg sm:text-xl lg:text-[23px] font-normal leading-relaxed">
                  We in Mahatma Gandhi Centennial Sindhu English Primary High school &amp; Junior College believe that a happy child is a successful individual . founded in 1952 it is a non-aided private school in the North Nagpur with a mission to empower children to achieve their greatest potential both as students and as members of the society. We create education to gives learner ability to think autonomously through various platform or opportunities.
                </p>
              ) : school.figmaAboutParagraphs && school.figmaAboutParagraphs.length > 0 ? (
                school.figmaAboutParagraphs.map((para, i) => (
                  <p
                    key={i}
                    className="text-[#475569] text-lg sm:text-xl lg:text-[23px] font-normal leading-relaxed"
                  >
                    {para}
                  </p>
                ))
              ) : (
                <p className="text-[#475569] text-lg sm:text-xl lg:text-[23px] font-normal leading-relaxed">
                  {school.about.join(" ")}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* CASE GMH: SHRI GAJANAN MAHARAJ HIGH SCHOOL (Figma Frame 44:1470)           */}
      {/* ========================================================================= */}
      {isGajananHigh ? (
        <>
          {/* 4. EVENT GALLERY SECTION (Frame 128: 44:1530 & 11 Images: 44:1536 to 44:1546, 44:1539, 44:1543) */}
          <section className="w-full bg-white py-14 sm:py-20 border-t border-slate-100">
            <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
              {/* Centered Heading with Green Line (Frame 128: 44:1530) */}
              <div className="flex flex-col items-center justify-center mb-14 text-center">
                <h2 className="text-3xl sm:text-4xl lg:text-[36px] font-extrabold text-[#0f172a] tracking-tight">
                  Event Gallery
                </h2>
                <div className="w-[291px] max-w-full h-[3px] bg-[#10b981] mt-2.5 rounded-full" />
              </div>

              {/* 11 Grid Photos in 3-column rows (433px x 324px, rounded 16px) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                {gmhGallery.map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedGalleryImg(img.src)}
                    className="rounded-[16px] overflow-hidden aspect-[4/3] bg-slate-100 cursor-pointer shadow-xs hover:shadow-md transition-shadow group relative"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="w-10 h-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-md">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : isMgJuniorCollege ? (
        <>
          {/* 4. FACILITIES SECTION (Node 44:1452 & Frame 212, 194, 211) */}
          <section className="w-full bg-white py-14 sm:py-20 border-t border-slate-100">
            <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
              {/* Centered Heading with Green Line (Frame 213: 44:1452) */}
              <div className="flex flex-col items-center justify-center mb-14 text-center">
                <h2 className="text-3xl sm:text-4xl lg:text-[36px] font-extrabold text-[#0f172a] tracking-tight">
                  Facilities
                </h2>
                <div className="w-[291px] max-w-full h-[3px] bg-[#10b981] mt-2.5 rounded-full" />
              </div>

              {/* 3 Facility Cards Grid (Frame 212, 194, 211 - width: 430px each, bg: #f4f8ff) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                {mgjcFacilities.map((facility, idx) => (
                  <div
                    key={idx}
                    className="bg-[#f4f8ff] rounded-[21px] p-5 sm:p-6 flex flex-col justify-between shadow-xs border border-blue-50/60"
                  >
                    <div>
                      {/* Image: 394px x 272px, rounded 18px */}
                      <div className="w-full h-64 sm:h-[272px] overflow-hidden rounded-[18px] mb-5 bg-slate-100">
                        <img
                          src={facility.image}
                          alt={facility.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Content */}
                      <div className="space-y-2 px-1">
                        <h3 className="text-lg sm:text-[20px] font-medium text-[#0f172a] leading-snug">
                          {facility.title}
                        </h3>
                        <p className="text-[#475569] text-sm sm:text-[16px] font-normal leading-relaxed">
                          {facility.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. EVENT GALLERY SECTION (Frame 128: 44:1322 & Images 44:1328 to 44:1332) */}
          <section className="w-full bg-white py-14 sm:py-20 border-t border-slate-100">
            <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
              {/* Centered Heading with Green Line (Frame 128: 44:1322) */}
              <div className="flex flex-col items-center justify-center mb-14 text-center">
                <h2 className="text-3xl sm:text-4xl lg:text-[36px] font-extrabold text-[#0f172a] tracking-tight">
                  Event Gallery
                </h2>
                <div className="w-[291px] max-w-full h-[3px] bg-[#10b981] mt-2.5 rounded-full" />
              </div>

              {/* 5 Grid Photos (3 in row 1, 2 in row 2) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                {mgjcGallery.map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedGalleryImg(img.src)}
                    className="rounded-[16px] overflow-hidden aspect-[4/3] bg-slate-100 cursor-pointer shadow-xs hover:shadow-md transition-shadow group relative"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="w-10 h-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-md">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : isMgHindiPrimary ? (
        <>
          {/* 4. SCHOOL FACILITIES SECTION (Node 44:1199: 4 Cards) */}
          <section className="w-full bg-white py-14 sm:py-20 border-t border-slate-100">
            <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
              {/* 4 Facility Cards Grid (309.5px each, rounded 16px, border #edf0f5) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {mghpFacilities.map((facility, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-[16px] border border-slate-200/80 p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow group"
                  >
                    <div>
                      {/* Image Frame: 210px x 114px, rounded 6px */}
                      <div className="w-full h-36 rounded-[6px] overflow-hidden mb-6 bg-slate-50 flex items-center justify-center p-2">
                        <img
                          src={facility.image}
                          alt={facility.title}
                          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>

                      {/* Content */}
                      <h3 className="text-lg sm:text-[20px] font-bold text-[#0f172a] leading-tight mb-3">
                        {facility.title}
                      </h3>
                      <p className="text-[#475569] text-sm sm:text-[14.5px] font-normal leading-relaxed">
                        {facility.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. EVENT GALLERY SECTION (Frame 128: 44:1090 & Images 44:1093 to 44:1098) */}
          <section className="w-full bg-white py-14 sm:py-20 border-t border-slate-100">
            <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
              {/* Centered Heading with Green Line (Frame 128: 44:1090) */}
              <div className="flex flex-col items-center justify-center mb-14 text-center">
                <h2 className="text-3xl sm:text-4xl lg:text-[36px] font-extrabold text-[#0f172a] tracking-tight">
                  Event Gallery
                </h2>
                <div className="w-[291px] max-w-full h-[3px] bg-[#10b981] mt-2.5 rounded-full" />
              </div>

              {/* 6 Grid Photos (3 cols x 2 rows, 428px x 321px, rounded 16px) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                {mghpGallery.map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedGalleryImg(img.src)}
                    className="rounded-[16px] overflow-hidden aspect-[4/3] bg-slate-100 cursor-pointer shadow-xs hover:shadow-md transition-shadow group relative"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="w-10 h-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-md">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : isOnkarlalHigh ? (
        <>
          {/* 4. EVENT GALLERY SECTION (Frame 198: 44:2688 & Images 44:2691 to 44:2696) */}
          <section className="w-full bg-white py-14 sm:py-20 border-t border-slate-100">
            <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
              {/* Centered Heading with Green Line (Frame 198: 44:2688) */}
              <div className="flex flex-col items-center justify-center mb-14 text-center">
                <h2 className="text-3xl sm:text-4xl lg:text-[36px] font-extrabold text-[#0f172a] tracking-tight">
                  Event Gallery
                </h2>
                <div className="w-[291px] max-w-full h-[3px] bg-[#10b981] mt-2.5 rounded-full" />
              </div>

              {/* 6 Grid Photos (3 cols x 2 rows, 362px x 271px, rounded 16px) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                {onkGallery.map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedGalleryImg(img.src)}
                    className="rounded-[16px] overflow-hidden aspect-[4/3] sm:h-[271px] bg-slate-100 cursor-pointer shadow-xs hover:shadow-md transition-shadow group relative"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="w-10 h-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-md">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : isKhubchandJunior ? (
        <>
          {/* 4. FACILITIES SECTION (Node 44:2471 to 44:2493) */}
          <section className="w-full bg-white py-14 sm:py-20 border-t border-slate-100">
            <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
              {/* Centered Heading with Green Line (Frame 128: 44:2471) */}
              <div className="flex flex-col items-center justify-center mb-14 text-center">
                <h2 className="text-3xl sm:text-4xl lg:text-[36px] font-extrabold text-[#0f172a] tracking-tight">
                  Facilities
                </h2>
                <div className="w-[291px] max-w-full h-[3px] bg-[#10b981] mt-2.5 rounded-full" />
              </div>

              {/* 3 Top Cards (Frame 212, 194, 211 - width: 430px each) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-8">
                {kbjcFacilitiesTop.map((facility) => (
                  <div
                    key={facility.id}
                    className="bg-[#f4f8ff] rounded-[21px] p-5 sm:p-6 flex flex-col justify-between shadow-xs border border-blue-50/60"
                  >
                    <div>
                      {/* Image: 394px x 272px, rounded 18px */}
                      <div className="w-full h-64 sm:h-[272px] overflow-hidden rounded-[18px] mb-5 bg-slate-100">
                        <img
                          src={facility.image}
                          alt={facility.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Content */}
                      <div className="space-y-2 px-1">
                        <h3 className="text-lg sm:text-[20px] font-medium text-[#171717] leading-snug">
                          {facility.title}
                        </h3>
                        <p className="text-[#64748b] text-sm sm:text-[16px] font-normal leading-relaxed">
                          {facility.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Wide Infrastructure Card (Frame 213 - width: 1315px, height: 558px) */}
              <div className="w-full bg-[#f4f8ff] rounded-[21px] p-5 sm:p-7 shadow-xs border border-blue-50/60">
                <div className="w-full h-64 sm:h-80 lg:h-[338px] overflow-hidden rounded-[18px] mb-6 bg-slate-100">
                  <img
                    src={kbjcFacilityInfrastructure.image}
                    alt={kbjcFacilityInfrastructure.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-2 px-1">
                  <h3 className="text-lg sm:text-[20px] font-medium text-[#171717] leading-snug">
                    {kbjcFacilityInfrastructure.title}
                  </h3>
                  <p className="text-[#64748b] text-sm sm:text-[16px] font-normal leading-relaxed">
                    {kbjcFacilityInfrastructure.description}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 5. EVENT GALLERY SECTION (Frame 198: 44:2494 & Images 44:2497 to 44:2505) */}
          <section className="w-full bg-white py-14 sm:py-20 border-t border-slate-100">
            <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
              {/* Centered Title with Green Line */}
              <div className="flex flex-col items-center justify-center mb-14 text-center">
                <h2 className="text-3xl sm:text-4xl lg:text-[36px] font-extrabold text-[#0f172a] tracking-tight">
                  Event Gallery
                </h2>
                <div className="w-[291px] max-w-full h-[3px] bg-[#10b981] mt-2.5 rounded-full" />
              </div>

              {/* 8 Event Gallery Photos (4 cols x 2 rows) */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                {kbjcGallery.map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedGalleryImg(img.src)}
                    className="rounded-[16px] overflow-hidden aspect-[4/3] sm:h-[244px] bg-slate-100 cursor-pointer shadow-xs hover:shadow-md transition-shadow group relative"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="w-10 h-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-md">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : isMgKindergarten ? (
        <>
          {/* 4. THE 10 NEP PILLARS OF EARLY CHILDHOOD DEVELOPMENT (Figma Nodes: 44:2272 - 44:2028 & 44:2209 - 44:1993) */}
          <section className="w-full bg-white py-14 sm:py-20 border-t border-slate-100">
            <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20 lg:space-y-24">
              {kindergartenPillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="flex flex-col lg:flex-row items-center gap-8 lg:gap-14"
                >
                  {/* Left: 538px x 468px image with cornerRadius 27px */}
                  <div className="w-full lg:w-[538px] h-[340px] sm:h-[420px] lg:h-[468px] rounded-[27px] overflow-hidden shadow-sm shrink-0 bg-slate-100">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Right: 701px content block */}
                  <div className="flex-1 w-full max-w-[701px]">
                    <h3 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#0f172a] tracking-tight leading-tight mb-4">
                      {pillar.title}
                    </h3>
                    {/* Coral Red Underline (Line 8: #dc4345) */}
                    <div className="w-full h-[2px] bg-[#dc4345] mb-6 sm:mb-8" />
                    <p className="text-[#334155] text-base sm:text-lg lg:text-[20px] font-medium leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 5. ACTIVITIES SECTION (Figma Node: 44:2281 & Frames 208, 209, 210, 211) */}
          <section className="w-full bg-white py-14 sm:py-20 border-t border-slate-100">
            <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
              {/* Centered Heading with Green Line (Frame 198: 44:2281) */}
              <div className="flex flex-col items-center justify-center mb-16 text-center">
                <h2 className="text-3xl sm:text-4xl lg:text-[36px] font-extrabold text-[#0f172a] tracking-tight">
                  Activities
                </h2>
                <div className="w-[460px] max-w-full h-[3px] bg-[#10b981] mt-3 rounded-full" />
              </div>

              {/* 2-Column Activities Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 max-w-[1280px] mx-auto mb-16">
                {/* Left Column: Garden Day & Creative Arts */}
                <div className="space-y-12">
                  <div>
                    <h3 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#0f172a] tracking-tight leading-tight mb-4">
                      {kindergartenActivitiesCol1[0].title}
                    </h3>
                    <div className="w-full h-[2px] bg-[#dc4345] mb-6" />
                    <p className="text-[#334155] text-base sm:text-lg lg:text-[20px] font-medium leading-relaxed">
                      {kindergartenActivitiesCol1[0].description}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#0f172a] tracking-tight leading-tight mb-4">
                      {kindergartenActivitiesCol1[1].title}
                    </h3>
                    <div className="w-full h-[2px] bg-[#dc4345] mb-6" />
                    <p className="text-[#334155] text-base sm:text-lg lg:text-[20px] font-medium leading-relaxed">
                      {kindergartenActivitiesCol1[1].description}
                    </p>
                  </div>
                </div>

                {/* Right Column: Sensory Play & Storytelling & Music */}
                <div className="space-y-12">
                  <div>
                    <h3 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#0f172a] tracking-tight leading-tight mb-4">
                      {kindergartenActivitiesCol2[0].title}
                    </h3>
                    <div className="w-full h-[2px] bg-[#dc4345] mb-6" />
                    <p className="text-[#334155] text-base sm:text-lg lg:text-[20px] font-medium leading-relaxed">
                      {kindergartenActivitiesCol2[0].description}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#0f172a] tracking-tight leading-tight mb-4">
                      {kindergartenActivitiesCol2[1].title}
                    </h3>
                    <div className="w-full h-[2px] bg-[#dc4345] mb-6" />
                    <p className="text-[#334155] text-base sm:text-lg lg:text-[20px] font-medium leading-relaxed whitespace-pre-line">
                      {kindergartenActivitiesCol2[1].description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 6. KINDERGARTEN GALLERY GRID (Figma Nodes: 44:2284, 44:2285, 44:2286, 44:2287) */}
          <section className="w-full bg-white py-10 sm:py-16">
            <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                {kindergartenGallery.map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedGalleryImg(img.src)}
                    className="rounded-[16px] overflow-hidden aspect-[4/3] sm:h-[244px] bg-slate-100 cursor-pointer shadow-xs hover:shadow-md transition-shadow group relative"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : isMgEnglishPrimary ? (
        <>
          {/* 4. FIGMA EVENT & GALLERY SECTION (Node: 44:1744 - 4 cards in 2x2 grid) */}
          <section className="w-full bg-white py-14 sm:py-20">
            <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
              {/* Centered Title Block with Green Line (Node: 44:1744) */}
              <div className="flex flex-col items-center justify-center mb-14 text-center">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
                  Event &amp; Gallery
                </h2>
                <div className="w-[291px] max-w-full h-[3px] bg-[#10b981] mt-2.5 rounded-full" />
              </div>

              {/* 4 Event Cards Grid (2 cols x 2 rows) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                {englishPrimaryEventCards.map((card) => (
                  <div
                    key={card.id}
                    className="bg-[#f4f8ff] rounded-2xl overflow-hidden p-5 sm:p-6 flex flex-col justify-between shadow-xs border border-blue-50"
                  >
                    <div>
                      {/* Photo (Node: 44:1755, 44:1768, 44:1762, 44:1774) */}
                      <div className="w-full h-64 sm:h-72 overflow-hidden mb-5">
                        <img
                          src={card.image}
                          alt={card.title}
                          className={`w-full h-full object-cover ${card.imgRadius}`}
                        />
                      </div>

                      {/* Content */}
                      <div className="space-y-3 px-1">
                        <h3 className="text-lg sm:text-[20px] font-bold text-[#0f172a] leading-snug">
                          {card.title}
                        </h3>
                        <p className="text-[#64748b] text-sm sm:text-[15.5px] leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                    </div>

                    {/* Date */}
                    <div className="pt-4 mt-4 text-xs sm:text-sm font-semibold text-[#0066ff] px-1">
                      {card.date}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. TOP FACILITIES FOR SCHOOL CHILDREN (Node: 44:1747 to 44:1782) */}
          <section className="w-full bg-white py-14 sm:py-20 border-t border-slate-100">
            <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
              {/* Centered Title with Green Line (Node: 44:1747) */}
              <div className="flex flex-col items-center justify-center mb-14 text-center">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
                  Top Facilities for School Children
                </h2>
                <div className="w-[291px] max-w-full h-[3px] bg-[#10b981] mt-2.5 rounded-full" />
              </div>

              {/* 4 Facilities Photos (Nodes: 44:1779 to 44:1782) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {englishPrimaryFacilities.map((fac, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedGalleryImg(fac.image)}
                    className="rounded-2xl overflow-hidden h-60 sm:h-64 bg-slate-100 cursor-pointer shadow-xs hover:shadow-md transition-shadow group relative"
                  >
                    <img
                      src={fac.image}
                      alt={fac.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 6. PARENTS TESTIMONIALS SECTION (Node: 44:1883) */}
          <section className="w-full bg-[#f8fafc] py-16 sm:py-24 border-y border-slate-100">
            <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Left Column: Quotation mark, Title, Nav arrows */}
                <div className="lg:col-span-4 flex flex-col justify-between self-stretch">
                  <div>
                    {/* Double quotation icon */}
                    <div className="text-slate-300 mb-4 select-none">
                      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] leading-tight">
                      Parents
                      <br />
                      Testimonials
                    </h2>
                  </div>

                  {/* Nav arrows & line indicator (matching Figma) */}
                  <div className="pt-10 flex items-center gap-4 text-slate-400">
                    <button
                      type="button"
                      aria-label="Previous testimonial"
                      className="w-8 h-8 flex items-center justify-center hover:text-slate-800 transition-colors cursor-pointer"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <div className="flex items-center gap-1.5">
                      <span className="w-6 h-[2px] bg-slate-800 rounded-full" />
                      <span className="w-2 h-2 rounded-full bg-slate-400" />
                      <span className="w-6 h-[2px] bg-slate-300 rounded-full" />
                    </div>
                    <button
                      type="button"
                      aria-label="Next testimonial"
                      className="w-8 h-8 flex items-center justify-center hover:text-slate-800 transition-colors cursor-pointer"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Right Column: 3 Testimonial Cards */}
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {englishPrimaryTestimonials.map((t, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between min-h-[300px]"
                    >
                      <div>
                        {/* 5 Stars Rating (Color: #00b67a green in Figma) */}
                        <div className="flex items-center gap-1 mb-4 text-[#00b67a]">
                          {Array.from({ length: 5 }).map((_, s) => (
                            <svg key={s} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>

                        {/* Review Quote Text */}
                        <p className="text-[#334155] text-[13.5px] leading-relaxed whitespace-pre-line mb-6">
                          {t.quote}
                        </p>
                      </div>

                      {/* Author Row */}
                      <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className="w-10 h-10 rounded-full object-cover border border-slate-200"
                        />
                        <div>
                          <div className="text-sm font-bold text-[#0f172a]">{t.name}</div>
                          <div className="text-xs text-slate-400">{t.date}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 7. BEYOND ACADEMICS SECTION (Node: 44:1750 to 44:1991) */}
          <section className="w-full bg-white py-16 sm:py-24">
            <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
              {/* Centered Title with Green Line (Node: 44:1750) */}
              <div className="flex flex-col items-center justify-center mb-14 text-center">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
                  Beyond Academics
                </h2>
                <div className="w-[291px] max-w-full h-[3px] bg-[#10b981] mt-2.5 rounded-full" />
              </div>

              {/* 8-Photo Gallery Grid (2 rows of 4 columns) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {englishPrimaryBeyondAcademics.map((imgSrc, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedGalleryImg(imgSrc)}
                    className="rounded-2xl overflow-hidden h-60 sm:h-64 bg-slate-100 cursor-pointer shadow-xs hover:shadow-md transition-shadow group relative"
                  >
                    <img
                      src={imgSrc}
                      alt={`Beyond Academics item ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="w-9 h-9 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-md">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : (
        /* ========================================================================= */
        /* CASE B: DEFAULT / MG HIGH SCHOOL (Figma Frame 44:659)                     */
        /* ========================================================================= */
        <>
          {/* 4. FIGMA FEATURE CARDS CAROUSEL SECTION (Node: 44:737) */}
          <section className="w-full bg-white py-12 lg:py-16 overflow-hidden">
            <div className="max-w-[1363px] mx-auto px-4 sm:px-6 lg:px-8 relative">
              <button
                onClick={handlePrevFeature}
                aria-label="Previous slide"
                className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-slate-200/90 shadow-md flex items-center justify-center text-slate-700 hover:text-[#0066ff] hover:border-[#0066ff] transition-all cursor-pointer active:scale-95"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                onClick={handleNextFeature}
                aria-label="Next slide"
                className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-slate-200/90 shadow-md flex items-center justify-center text-slate-700 hover:text-[#0066ff] hover:border-[#0066ff] transition-all cursor-pointer active:scale-95"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-6">
                {features.map((feature, idx) => {
                  const isHighlight = idx === 2;
                  const svgSrc = featureSvgs[idx % featureSvgs.length];

                  return (
                    <div
                      key={idx}
                      className="rounded-2xl p-7 flex flex-col justify-start bg-white border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-lg transition-all duration-300 min-h-[520px]"
                    >
                      <div className="w-full h-44 flex items-center justify-center mb-5">
                        <img
                          src={svgSrc}
                          alt={feature.title}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>

                      <h3
                        className={`text-[17px] font-bold leading-snug mb-3.5 font-['Inter',sans-serif] ${
                          isHighlight ? "text-[#0066ff]" : "text-[#0f172a]"
                        }`}
                      >
                        {feature.title}
                      </h3>

                      <p className="text-[#64748b] text-[13.5px] leading-relaxed font-['Inter',sans-serif]">
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-center gap-2 mt-9">
                {Array.from({ length: 11 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentFeatureIndex(i % features.length)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                      i === currentFeatureIndex % 11
                        ? "bg-[#0066ff] scale-110"
                        : "bg-[#cbd5e1] hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* 5. FIGMA EVENT & GALLERY SECTION (Node: 44:887 to 44:911) */}
          <section className="w-full bg-white py-16 sm:py-24">
            <div className="max-w-[1344px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col items-center justify-center mb-14 text-center">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
                  Event &amp; Gallery
                </h2>
                <div className="w-[291px] max-w-full h-[3px] bg-[#10b981] mt-2.5 rounded-full" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                {highSchoolEventCards.map((card, idx) => (
                  <div
                    key={idx}
                    className="bg-[#f4f8ff] rounded-2xl overflow-hidden p-4 sm:p-5 flex flex-col justify-start"
                  >
                    <div className="w-full h-64 overflow-hidden mb-5">
                      <img
                        src={card.image}
                        alt={card.title}
                        className={`w-full h-full object-cover ${card.imgRadius}`}
                      />
                    </div>

                    <div className="space-y-3 px-1">
                      <h3 className="text-lg sm:text-[20px] font-bold text-[#0f172a] leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-[#64748b] text-sm sm:text-[16px] leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {highSchoolGallery.map((imgSrc, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedGalleryImg(imgSrc)}
                    className="rounded-2xl overflow-hidden h-72 sm:h-80 bg-slate-100 cursor-pointer shadow-xs hover:shadow-md transition-shadow group relative"
                  >
                    <img
                      src={imgSrc}
                      alt={`Campus gallery photo ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="w-10 h-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-md">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* ========================================================================= */}
      {/* COMMON CALL TO ACTION BANNER SECTION (Node: 44:912 / 44:1783 / 44:2109)    */}
      {/* ========================================================================= */}
      <section className="w-full max-w-[1361px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-16">
        <div className="relative w-full rounded-[32px] sm:rounded-[40px] overflow-hidden shadow-2xl bg-[#111e3b]">
          {/* Full-Width Background Photo (1361px x 580px, cornerRadius: 40px) */}
          <div className="w-full relative aspect-[16/11] sm:aspect-[16/9] lg:aspect-[1361/580] min-h-[440px] sm:min-h-[500px] lg:min-h-[580px]">
            <img
              src={
                isGajananHigh
                  ? gmhCtaBgImg
                  : isMgJuniorCollege
                  ? mgjcCtaBgImg
                  : isMgHindiPrimary
                  ? mghpCtaBgImg
                  : isOnkarlalHigh
                  ? onkCtaBgImg
                  : isKhubchandJunior
                  ? kbjcCtaBgImg
                  : isMgKindergarten
                  ? mgkCtaBgImg
                  : mgCtaBgImg
              }
              alt="School Ceremony Celebration"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Overlapping Navy Callout Box (width: 1361px, height: 170px, bg: #111e3b, cornerRadius: 24px) */}
          <div className="absolute bottom-0 inset-x-0 w-full bg-[#111e3b] rounded-t-[24px] px-5 sm:px-10 lg:px-12 py-5 sm:py-8 lg:py-9 flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 shadow-2xl border-t border-slate-800/80 z-10">
            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[34px] font-extrabold text-white leading-tight font-['Plus_Jakarta_Sans',sans-serif]">
                Ready to give your child
                <br />
                perfect beginning?
              </h2>
            </div>

            <div className="bg-[#46e6a7] rounded-2xl sm:rounded-full px-4 sm:px-8 py-3 sm:py-4 flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-6 lg:gap-7 shadow-md shrink-0 self-stretch sm:self-start lg:self-auto">
              <a
                href="tel:+919765587755"
                className="inline-flex items-center gap-2 text-[#1e293b] font-bold text-xs sm:text-sm md:text-base hover:opacity-80 transition-opacity"
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 text-[#1e293b] shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>+91 97655 87755</span>
              </a>

              <a
                href="mailto:info@sindhueducationsociety.com"
                className="inline-flex items-center gap-2 text-[#1e293b] font-bold text-xs sm:text-sm md:text-base hover:opacity-80 transition-opacity"
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 text-[#1e293b] shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span>info@sindhueducationsociety.com</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Lightbox Modal */}
      {selectedGalleryImg && (
        <div
          onClick={() => setSelectedGalleryImg(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl bg-black">
            <button
              onClick={() => setSelectedGalleryImg(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/40 transition-colors z-10 cursor-pointer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <img
              src={selectedGalleryImg}
              alt="Enlarged gallery view"
              className="w-full h-full object-contain max-h-[85vh] rounded-xl"
            />
          </div>
        </div>
      )}

      {/* 9. Global SES Footer */}
      <Footer />
    </div>
  );
};

export default SchoolDetailPage;
