export const academy = {
  name: "Haytham Academy",
  shortName: "HA",
  tagline: "Excellence in Private Education",
  description:
    "Haytham Academy is a premier private tutoring institution dedicated to unlocking every student's potential through personalized instruction, expert educators, and a proven track record of academic success.",
  email: "info@haythamacademy.com",
  phone: "+966 50 123 4567",
  whatsapp: "+966501234567",
  address: "King Fahd Road, Al Olaya District, Riyadh, Saudi Arabia",
  founded: 2015,
  social: {
    facebook: "https://facebook.com/haythamacademy",
    instagram: "https://instagram.com/haythamacademy",
    twitter: "https://twitter.com/haythamacademy",
    youtube: "https://youtube.com/haythamacademy",
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/teachers", label: "Teachers" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const stats = [
  { label: "Active Students", value: 1200, suffix: "+" },
  { label: "Expert Teachers", value: 45, suffix: "+" },
  { label: "Courses Offered", value: 28, suffix: "" },
  { label: "Success Rate", value: 96, suffix: "%" },
];

export const whyChooseUs = [
  {
    title: "Expert Educators",
    description:
      "Learn from certified teachers with years of experience in their specialized subjects and proven teaching methodologies.",
    icon: "graduation-cap",
  },
  {
    title: "Personalized Learning",
    description:
      "Custom study plans tailored to each student's strengths, weaknesses, and academic goals for maximum progress.",
    icon: "target",
  },
  {
    title: "Proven Results",
    description:
      "96% of our students achieve their target grades with measurable improvement within the first semester.",
    icon: "trophy",
  },
  {
    title: "Flexible Scheduling",
    description:
      "Choose from morning, evening, and weekend sessions that fit your family's busy lifestyle seamlessly.",
    icon: "calendar",
  },
  {
    title: "Small Class Sizes",
    description:
      "Intimate groups of 4–8 students ensure every learner receives individual attention and support.",
    icon: "users",
  },
  {
    title: "Modern Facilities",
    description:
      "State-of-the-art classrooms equipped with smart boards, digital resources, and comfortable study spaces.",
    icon: "building",
  },
];

export const subjectCategories = [
  "All",
  "Mathematics",
  "Sciences",
  "Languages",
  "Computer Science",
  "Test Prep",
];

export type Course = {
  id: string;
  title: string;
  subject: string;
  category: string;
  level: string;
  teacher: string;
  duration: string;
  description: string;
  students: number;
};

export const courses: Course[] = [
  {
    id: "math-advanced",
    title: "Advanced Mathematics",
    subject: "Mathematics",
    category: "Mathematics",
    level: "Advanced",
    teacher: "Dr. Ahmed Hassan",
    duration: "12 weeks",
    description: "Master calculus, algebra, and advanced problem-solving techniques for top grades.",
    students: 24,
  },
  {
    id: "physics-igcse",
    title: "IGCSE Physics",
    subject: "Physics",
    category: "Sciences",
    level: "IGCSE",
    teacher: "Prof. Sarah Al-Mansouri",
    duration: "16 weeks",
    description: "Comprehensive physics curriculum covering mechanics, electricity, and waves.",
    students: 18,
  },
  {
    id: "chemistry-a-level",
    title: "A-Level Chemistry",
    subject: "Chemistry",
    category: "Sciences",
    level: "A-Level",
    teacher: "Dr. Omar Khalil",
    duration: "14 weeks",
    description: "In-depth organic and inorganic chemistry with extensive lab practice sessions.",
    students: 15,
  },
  {
    id: "english-literature",
    title: "English Literature",
    subject: "English",
    category: "Languages",
    level: "Intermediate",
    teacher: "Ms. Layla Farouk",
    duration: "10 weeks",
    description: "Develop critical analysis skills and master essay writing for literature exams.",
    students: 20,
  },
  {
    id: "arabic-advanced",
    title: "Advanced Arabic",
    subject: "Arabic",
    category: "Languages",
    level: "Advanced",
    teacher: "Dr. Fatima Al-Rashid",
    duration: "12 weeks",
    description: "Refine grammar, composition, and literary analysis in classical and modern Arabic.",
    students: 22,
  },
  {
    id: "programming-python",
    title: "Python Programming",
    subject: "Computer Science",
    category: "Computer Science",
    level: "Beginner",
    teacher: "Eng. Youssef Nabil",
    duration: "8 weeks",
    description: "Learn programming fundamentals, data structures, and build real-world projects.",
    students: 16,
  },
  {
    id: "sat-prep",
    title: "SAT Preparation",
    subject: "Test Prep",
    category: "Test Prep",
    level: "Advanced",
    teacher: "Dr. Ahmed Hassan",
    duration: "10 weeks",
    description: "Intensive SAT math and verbal preparation with practice tests and strategies.",
    students: 30,
  },
  {
    id: "biology-igcse",
    title: "IGCSE Biology",
    subject: "Biology",
    category: "Sciences",
    level: "IGCSE",
    teacher: "Prof. Sarah Al-Mansouri",
    duration: "14 weeks",
    description: "Complete biology syllabus with visual learning aids and exam-focused revision.",
    students: 19,
  },
];

export type Teacher = {
  id: string;
  name: string;
  subject: string;
  experience: string;
  description: string;
  image: string;
  students: number;
};

export const teachers: Teacher[] = [
  {
    id: "ahmed-hassan",
    name: "Dr. Ahmed Hassan",
    subject: "Mathematics & SAT Prep",
    experience: "15+ years",
    description:
      "PhD in Applied Mathematics with a passion for making complex concepts accessible. Former university lecturer.",
    image: "/teachers/teacher1.jpg",
    students: 320,
  },
  {
    id: "sarah-mansouri",
    name: "Prof. Sarah Al-Mansouri",
    subject: "Physics & Biology",
    experience: "12+ years",
    description:
      "IGCSE and A-Level specialist with a track record of 98% student pass rates in science subjects.",
    image: "/teachers/teacher2.jpg",
    students: 280,
  },
  {
    id: "omar-khalil",
    name: "Dr. Omar Khalil",
    subject: "Chemistry",
    experience: "10+ years",
    description:
      "Research scientist turned educator, bringing real-world laboratory experience into every lesson.",
    image: "/teachers/teacher3.jpg",
    students: 195,
  },
  {
    id: "layla-farouk",
    name: "Ms. Layla Farouk",
    subject: "English Literature",
    experience: "8+ years",
    description:
      "Cambridge-certified English teacher specializing in essay writing and literary analysis techniques.",
    image: "/teachers/teacher4.jpg",
    students: 210,
  },
  {
    id: "fatima-rashid",
    name: "Dr. Fatima Al-Rashid",
    subject: "Arabic Language",
    experience: "14+ years",
    description:
      "Expert in classical and modern Arabic with published works on language pedagogy and composition.",
    image: "/teachers/teacher5.jpg",
    students: 175,
  },
  {
    id: "youssef-nabil",
    name: "Eng. Youssef Nabil",
    subject: "Computer Science",
    experience: "7+ years",
    description:
      "Software engineer and coding instructor who helps students build portfolio-ready programming projects.",
    image: "/teachers/teacher6.jpg",
    students: 150,
  },
];

export const studentResults = [
  { name: "Mohammed A.", subject: "Mathematics", grade: "A*", improvement: "+2 grades" },
  { name: "Noura S.", subject: "Physics", grade: "A", improvement: "+1 grade" },
  { name: "Khalid R.", subject: "Chemistry", grade: "A*", improvement: "+2 grades" },
  { name: "Aisha M.", subject: "English", grade: "A", improvement: "+1 grade" },
  { name: "Faisal H.", subject: "SAT Math", grade: "780/800", improvement: "+120 pts" },
  { name: "Rania K.", subject: "Biology", grade: "A*", improvement: "+2 grades" },
];

export const testimonials = [
  {
    name: "Mrs. Al-Saud",
    role: "Parent of Grade 11 Student",
    quote:
      "Haytham Academy transformed my son's approach to mathematics. He went from struggling to achieving an A* in just one term. The teachers are truly exceptional.",
    rating: 5,
  },
  {
    name: "Abdullah M.",
    role: "A-Level Graduate",
    quote:
      "The personalized attention and small class sizes made all the difference. I secured admission to my dream university thanks to the SAT prep program.",
    rating: 5,
  },
  {
    name: "Dr. Hana W.",
    role: "Parent of Twin Students",
    quote:
      "Both my children attend different courses here. The flexible scheduling and consistent quality across subjects is remarkable. Highly recommended.",
    rating: 5,
  },
  {
    name: "Yasmin T.",
    role: "IGCSE Student",
    quote:
      "The science teachers explain everything so clearly with real examples. I finally understand physics and chemistry — and my grades show it!",
    rating: 5,
  },
];

export const galleryImages = [
  { src: "/gallery/image1.jpg", alt: "Modern classroom with smart board" },
  { src: "/gallery/image2.jpg", alt: "Students in group study session" },
  { src: "/gallery/image3.jpg", alt: "Science laboratory session" },
  { src: "/gallery/image4.jpg", alt: "Graduation ceremony celebration" },
  { src: "/gallery/image5.jpg", alt: "One-on-one tutoring session" },
  { src: "/gallery/image6.jpg", alt: "Academy building exterior" },
];

export const faqs = [
  {
    question: "What age groups do you teach?",
    answer:
      "We offer programs for students from Grade 6 through university preparation, including IGCSE, A-Level, and SAT/ACT prep courses.",
  },
  {
    question: "How do I register my child?",
    answer:
      "You can register online through our registration page, visit our campus, or contact us via WhatsApp. Our team will schedule a free assessment session.",
  },
  {
    question: "What is the class size?",
    answer:
      "We maintain small groups of 4–8 students per class to ensure personalized attention. One-on-one tutoring is also available.",
  },
  {
    question: "Do you offer online classes?",
    answer:
      "Yes, we offer both in-person and live online sessions with the same curriculum, materials, and teacher quality.",
  },
  {
    question: "What are the tuition fees?",
    answer:
      "Fees vary by subject, level, and format (group vs. private). Contact us for a detailed fee structure tailored to your needs.",
  },
  {
    question: "Can I switch courses or teachers?",
    answer:
      "Absolutely. We want every student to thrive. Course changes can be made within the first two weeks at no additional cost.",
  },
];

export const educationLevels = [
  "Grade 6–8",
  "Grade 9–10 (IGCSE)",
  "Grade 11–12 (A-Level)",
  "University Preparation",
  "Adult Learning",
];

export const subjectOptions = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "Arabic",
  "Computer Science",
  "SAT/ACT Prep",
  "Other",
];

export const aboutContent = {
  mission:
    "To empower every student with the knowledge, skills, and confidence to achieve academic excellence and become lifelong learners who contribute positively to society.",
  vision:
    "To be the most trusted private academy in the region, recognized for transforming students into confident achievers through innovative teaching and unwavering dedication.",
  values: [
    {
      title: "Excellence",
      description: "We pursue the highest standards in teaching, learning, and student outcomes.",
    },
    {
      title: "Integrity",
      description: "Honest communication with parents and students builds the trust we cherish.",
    },
    {
      title: "Innovation",
      description: "We embrace modern teaching tools and methodologies to enhance learning.",
    },
    {
      title: "Compassion",
      description: "Every student is unique. We nurture growth with patience, empathy, and care.",
    },
  ],
  approach: [
    {
      title: "Diagnostic Assessment",
      description: "We begin with a thorough evaluation to understand each student's current level and learning style.",
    },
    {
      title: "Customized Curriculum",
      description: "Study plans are tailored to address gaps and accelerate progress toward target grades.",
    },
    {
      title: "Continuous Feedback",
      description: "Regular progress reports keep parents informed and students motivated throughout their journey.",
    },
    {
      title: "Exam Preparation",
      description: "Focused revision strategies, past papers, and mock exams ensure students are fully prepared.",
    },
  ],
  trustReasons: [
    "Licensed and accredited private education institution",
    "15+ years of proven academic excellence",
    "Transparent progress tracking for parents",
    "Safe, modern, and inspiring learning environment",
    "Dedicated student success counselors",
    "Flexible payment plans available",
  ],
};
