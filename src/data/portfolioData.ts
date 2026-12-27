export type ShowcaseFilter = 'all' | 'ventures' | 'projects' | 'leadership'

export interface PipelineStage {
  id: string
  stage: string
  focus: string
  detail: string
  metric?: string
}

export interface ShowcaseItem {
  id: string
  index: string
  title: string
  subtitle: string
  period: string
  role: string
  category: Exclude<ShowcaseFilter, 'all'>
  tags: Exclude<ShowcaseFilter, 'all'>[]
  featured: boolean
  visualKind:
    | 'ufill'
    | 'aspire'
    | 'salemiot'
    | 'sector'
    | 'student'
    | 'otomatiks'
    | 'agri'
    | 'science'
    | 'mechanical'
    | 'embedded'
    | 'edtech'
  heroMetric: string
  heroMetricLabel: string
  summary: string
  objective: string
  approach: string
  focusAreas: string[]
  metrics: { label: string; value: string; note: string }[]
  pipeline: PipelineStage[]
  highlights: { title: string; detail: string }[]
}

export interface ExperienceItem {
  id: string
  period: string
  organization: string
  role: string
  location: string
  summary: string
  highlights: string[]
  tags: string[]
}

export interface ExpertiseGroup {
  id: string
  code: string
  title: string
  note: string
  items: { name: string; tag: string }[]
}

export interface EducationEntry {
  id: string
  level: string
  degree: string
  institution: string
  location: string
  period?: string
  note: string
}

export interface AwardItem {
  code: string
  title: string
  issuer: string
  event?: string
  detail: string
}

export const PROFILE = {
  name: 'Muthubalaji M',
  upperName: 'MUTHUBALAJI M',
  monogram: 'MB',
  location: 'Salem, Tamil Nadu, India',
  roleHeadline: 'AI & Robotics Professional | Project Developer | Technical Educator | Entrepreneur',
  shortRole: 'AI & Robotics · Project Developer · Entrepreneur',
  tagline: 'Turning Ideas into Innovation. Building Technology for the Future.',
  availability: 'OPEN TO COLLABORATION, PROJECTS & INNOVATION',
  email: 'msmuthu4545@gmail.com',
  phone: '+91 86105 65660',
  phoneHref: '+918610565660',
  ctaLine: "Let's Connect, Collaborate, and Create Something Innovative.",
  whoIAm: [
    'I am Muthubalaji M, an Agriculture Engineering graduate with a strong passion for engineering, technology, innovation, and entrepreneurship.',
    'Although my academic background is in Agriculture Engineering, my deep interest in engineering and technology inspired me to pursue a career in Artificial Intelligence, Robotics, IoT, and Embedded Systems.',
    'With over five years of overall professional experience, including more than three years in Robotics and AI and two years in Office Administration, I have developed a multidisciplinary skill set that combines technical expertise, project development, education, administration, leadership, and business management.',
    'I have contributed to more than 10 projects across different sectors and have been involved in developing over 200 projects for school and college students in areas such as Science, Agriculture, Mechanical Engineering, and other technical domains.',
    'Beyond my professional career, I am an entrepreneur and the founder of three ventures: U Fill Academy, Aspire Academy, and Salem IoT. Through these ventures, I aim to promote technical education, practical learning, project development, and skill-based training.',
    'My goal is to bridge the gap between ideas and real-world applications by developing innovative solutions and empowering the next generation of technology creators.',
  ],
  vision: {
    statement:
      'My vision is to make technology more accessible, encourage innovation among students, and develop practical solutions that address real-world challenges.',
    quote:
      'I believe that engineering is not just about understanding technology; it is about using knowledge creatively to solve problems, improve lives, and build a better future.',
    commitment:
      'Through my professional work, educational initiatives, and entrepreneurial ventures, I aspire to inspire young minds and contribute to the growth of the technology and innovation ecosystem.',
  },
  telemetryStrip: [
    { label: 'Overall Experience', value: '5+ Years' },
    { label: 'Robotics & AI', value: '3+ Years' },
    { label: 'Office Administration', value: '2 Years' },
    { label: 'Student Projects', value: '200+' },
    { label: 'Multi-Sector Projects', value: '10+' },
    { label: 'Ventures Founded', value: '03' },
  ],
  marqueeItems: [
    'ARTIFICIAL INTELLIGENCE',
    'ROBOTICS & EMBEDDED SYSTEMS',
    'INTERNET OF THINGS (IoT)',
    'U FILL ACADEMY',
    'ASPIRE ACADEMY',
    'SALEM IoT',
    '200+ STUDENT PROJECTS',
    '10+ MULTI-SECTOR PROJECTS',
    'AGRICULTURE ENGINEERING',
    'QGIS & GEOSPATIAL',
    'TECHNICAL EDUCATION',
    'FOUNDER & TEAM LEADER',
  ],
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'u-fill-academy',
    index: '01',
    title: 'U Fill Academy',
    subtitle: 'Technical Education · Practical Skill Development · Future Tech',
    period: 'FOUNDER',
    role: 'Founder & Technical Venture',
    category: 'ventures',
    tags: ['ventures', 'leadership'],
    featured: true,
    visualKind: 'ufill',
    heroMetric: '07 Tracks',
    heroMetricLabel: 'Core Technical & Skill Development Programs',
    summary:
      'U Fill Academy focuses on technical education and practical skill development — providing technology-oriented learning experiences that build technical knowledge, creativity, and problem-solving abilities.',
    objective:
      'Close the gap between classroom theory and hands-on technology skills for students eager to explore modern engineering domains.',
    approach:
      'Deliver practical, project-led learning across seven structured areas spanning Artificial Intelligence, Robotics, Application Development, Animation, Abacus, Embedded Systems, and IoT.',
    focusAreas: [
      'Artificial Intelligence',
      'Robotics',
      'Application Development',
      'Animation Development',
      'Abacus',
      'Embedded Systems',
      'Internet of Things (IoT)',
    ],
    metrics: [
      { label: 'Role', value: 'Founder', note: 'Venture leadership & curriculum' },
      { label: 'Training Tracks', value: '7 Areas', note: 'AI, Robotics, App, IoT & more' },
      { label: 'Learning Model', value: 'Hands-On', note: 'Practical project-driven approach' },
      { label: 'Outcome', value: 'Creativity', note: 'Problem-solving & technical depth' },
    ],
    pipeline: [
      {
        id: 'foundation',
        stage: '01 · Core Analytical Foundations',
        focus: 'Abacus & Logical Thinking',
        detail:
          'Builds speed, concentration, numerical confidence, and structured problem-solving habits early in a learner’s journey.',
        metric: 'Mental Agility',
      },
      {
        id: 'creative',
        stage: '02 · Software & Creative Tech',
        focus: 'App & Animation Development',
        detail:
          'Equips learners to build educational applications, interactive web/mobile apps, and animated visual storytelling projects.',
        metric: 'Creative Output',
      },
      {
        id: 'hardware',
        stage: '03 · Hardware & Robotics',
        focus: 'Robotics, Embedded Systems & IoT',
        detail:
          'Guides students through microcontrollers, Arduino development, sensors, circuits, and wireless control in practical builds.',
        metric: 'Real Hardware',
      },
      {
        id: 'ai',
        stage: '04 · Applied Intelligence',
        focus: 'Artificial Intelligence & EdTech',
        detail:
          'Introduces practical AI concepts and smart automation so students understand how intelligent systems solve real-world challenges.',
        metric: 'Future-Ready',
      },
    ],
    highlights: [
      {
        title: 'Technical Education Focus',
        detail:
          'Purpose-built to turn passive learners into active builders with hands-on exposure to modern technology stacks.',
      },
      {
        title: 'Multidisciplinary Curriculum',
        detail:
          'Spans cognitive training (Abacus), creative software (Apps & Animation), and deep hardware (Robotics, Embedded, IoT, AI).',
      },
    ],
  },
  {
    id: 'salem-iot',
    index: '02',
    title: 'Salem IoT',
    subtitle: 'Project Development Centre · Practical Implementation · Technical Support',
    period: 'FOUNDER',
    role: 'Founder & Project Development Centre',
    category: 'ventures',
    tags: ['ventures', 'projects'],
    featured: true,
    visualKind: 'salemiot',
    heroMetric: 'Dev Centre',
    heroMetricLabel: 'Dedicated Project Development & Technical Support Hub',
    summary:
      'Salem IoT is a technology-focused venture that maintains a project development centre. Its focus includes technology projects, practical implementation, and project-related technical support.',
    objective:
      'Provide a dedicated space and engineering support hub where ideas are translated into working hardware, IoT, and technology prototypes.',
    approach:
      'Combine requirement understanding, embedded system integration, sensor prototyping, and end-to-end technical mentoring to encourage innovation.',
    focusAreas: [
      'Technology Projects',
      'Practical Implementation',
      'IoT & Sensor Systems',
      'Hardware Prototyping',
      'Technical Support',
      'Embedded Integration',
    ],
    metrics: [
      { label: 'Role', value: 'Founder', note: 'Venture & centre operations' },
      { label: 'Facility', value: 'Centre', note: 'Project development hub' },
      { label: 'Core Focus', value: 'IoT & Tech', note: 'Hardware + software builds' },
      { label: 'Mission', value: 'Innovation', note: 'Practical technology solutions' },
    ],
    pipeline: [
      {
        id: 'req',
        stage: '01 · Requirement Discovery',
        focus: 'Practical Problem Framing',
        detail:
          'Understanding practical requirements for student, institutional, or customer concepts before selecting hardware and software.',
        metric: 'Clear Scope',
      },
      {
        id: 'proto',
        stage: '02 · Hardware & Sensor Prototyping',
        focus: 'Microcontrollers & Circuit Integration',
        detail:
          'Designing sensor-based systems, Arduino/microcontroller boards, wireless control modules, and electronic circuits.',
        metric: 'Working Rig',
      },
      {
        id: 'integ',
        stage: '03 · Implementation & Support',
        focus: 'Testing & Troubleshooting',
        detail:
          'Integrating software control with physical hardware and offering hands-on project-related technical support.',
        metric: 'Functional App',
      },
      {
        id: 'impact',
        stage: '04 · Ecosystem Enablement',
        focus: 'Innovation & Knowledge Sharing',
        detail:
          'Empowering aspiring makers and innovators in Salem to build practical technology solutions with real-world utility.',
        metric: 'Salem Hub',
      },
    ],
    highlights: [
      {
        title: 'Hands-On Development Centre',
        detail:
          'Dedicated centre supporting end-to-end prototyping, hardware testing, and practical technical implementation.',
      },
      {
        title: 'Real-World Technology Focus',
        detail:
          'Transforms conceptual IoT and embedded ideas into demonstrable, working technology solutions.',
      },
    ],
  },
  {
    id: 'aspire-academy',
    index: '03',
    title: 'Aspire Academy',
    subtitle: 'Educational Support · Personal Skill Development · Confidence',
    period: 'FOUNDER',
    role: 'Founder & Educational Venture',
    category: 'ventures',
    tags: ['ventures', 'leadership'],
    featured: true,
    visualKind: 'aspire',
    heroMetric: 'Holistic',
    heroMetricLabel: 'Communication, Confidence & Learning Ability Programs',
    summary:
      'Aspire Academy focuses on educational support and personal skill development — aiming to improve students’ communication skills, confidence, and overall learning abilities.',
    objective:
      'Complement technical proficiency with strong foundational communication, presentation, and personal learning skills.',
    approach:
      'Structured programs centered on Spoken English, Handwriting, and additional educational and skill-development initiatives tailored for student growth.',
    focusAreas: [
      'Spoken English',
      'Handwriting',
      'Educational Support',
      'Personal Skill Development',
      'Communication Skills',
      'Confidence Building',
    ],
    metrics: [
      { label: 'Role', value: 'Founder', note: 'Educational venture lead' },
      { label: 'Core Focus', value: 'Skills', note: 'Support & personal growth' },
      { label: 'Flagship Areas', value: 'English+', note: 'Spoken English & Handwriting' },
      { label: 'Goal', value: 'Confidence', note: 'Stronger learning abilities' },
    ],
    pipeline: [
      {
        id: 'comm',
        stage: '01 · Spoken English Practice',
        focus: 'Clarity & Fluency',
        detail:
          'Practical communication exercises that help students speak clearly, participate actively, and express ideas with confidence.',
        metric: 'Fluency',
      },
      {
        id: 'write',
        stage: '02 · Handwriting Improvement',
        focus: 'Presentation & Discipline',
        detail:
          'Guided handwriting programs designed to refine neatness, legibility, speed, and academic presentation quality.',
        metric: 'Legibility',
      },
      {
        id: 'edu',
        stage: '03 · Educational Support',
        focus: 'Additional Skill Programs',
        detail:
          'Complementary learning programs reinforcing study habits, comprehension, and personal confidence across age groups.',
        metric: 'Growth',
      },
      {
        id: 'synergy',
        stage: '04 · Future Readiness',
        focus: 'Mindset & Expression',
        detail:
          'Pairing Aspire Academy’s soft skills with U Fill Academy’s technical training for well-rounded student development.',
        metric: 'Balanced',
      },
    ],
    highlights: [
      {
        title: 'Beyond Technical Training',
        detail:
          'Recognizes that innovation thrives when students can articulate, write, and present their ideas with confidence.',
      },
      {
        title: 'Student-Centered Growth',
        detail:
          'Focuses on measurable improvements in everyday communication, handwriting, and independent learning ability.',
      },
    ],
  },
  {
    id: 'multi-sector-projects',
    index: '04',
    title: '10+ Multi-Sector Projects',
    subtitle: 'Customer Applications · Hardware + Software Integration',
    period: 'EXPERIENCE',
    role: 'Project Developer & Lead',
    category: 'projects',
    tags: ['projects', 'leadership'],
    featured: true,
    visualKind: 'sector',
    heroMetric: '10+ Builds',
    heroMetricLabel: 'Projects Across Different Sectors & Customer Needs',
    summary:
      'Contributed to the development of more than 10 projects intended for customers and applications across different sectors — integrating hardware and software into functional real-world solutions.',
    objective:
      'Solve practical cross-sector requirements by converting raw ideas into reliable, working hardware-software systems.',
    approach:
      'Follow a disciplined four-step engineering workflow: understanding practical requirements, designing suitable solutions, integrating hardware and software, and transforming ideas into functional applications.',
    focusAreas: [
      'Requirement Analysis',
      'Solution Design',
      'Hardware Integration',
      'Software Integration',
      'Cross-Sector Applications',
      'Functional Prototyping',
    ],
    metrics: [
      { label: 'Delivered Scope', value: '10+', note: 'Customer & sector projects' },
      { label: 'Architecture', value: 'HW + SW', note: 'End-to-end integration' },
      { label: 'Methodology', value: '4 Stages', note: 'Idea to functional build' },
      { label: 'Sectors', value: 'Diverse', note: 'Multi-domain applications' },
    ],
    pipeline: [
      {
        id: 'understand',
        stage: '01 · Understand Requirements',
        focus: 'Practical Needs Discovery',
        detail:
          'Mapping real-world constraints, user goals, and operational context before proposing technical architecture.',
        metric: 'Grounded',
      },
      {
        id: 'design',
        stage: '02 · Design Suitable Solutions',
        focus: 'System & Circuit Planning',
        detail:
          'Selecting the right microcontrollers, sensors, wireless controls, and application frameworks to match the need.',
        metric: 'Tailored',
      },
      {
        id: 'integrate',
        stage: '03 · Integrate HW & SW',
        focus: 'Embedded + App Convergence',
        detail:
          'Bringing together electronics, firmware, automation logic, and web/mobile interfaces into one cohesive system.',
        metric: 'Unified',
      },
      {
        id: 'deliver',
        stage: '04 · Functional Application',
        focus: 'Real-World Execution',
        detail:
          'Validating reliability and turning initial concepts into practical, working applications across sectors.',
        metric: 'Deployed',
      },
    ],
    highlights: [
      {
        title: 'Outcome-Oriented Engineering',
        detail:
          'Prioritizes practical usefulness, clean integration, and functional reliability over abstract complexity.',
      },
      {
        title: 'Cross-Disciplinary Adaptability',
        detail:
          'Applies insights from Agriculture Engineering, Robotics, AI, IoT, and Software Development simultaneously.',
      },
    ],
  },
  {
    id: 'student-projects',
    index: '05',
    title: '200+ Student Projects',
    subtitle: 'School & College Innovation · 7 Technical & Science Domains',
    period: 'MENTORSHIP',
    role: 'Project Developer & Technical Mentor',
    category: 'projects',
    tags: ['projects', 'leadership'],
    featured: true,
    visualKind: 'student',
    heroMetric: '200+ Projects',
    heroMetricLabel: 'School & College Projects Across 7 Domains',
    summary:
      'Involved in developing more than 200 projects for school and college students covering Science Exhibitions, Agriculture Engineering, Mechanical Engineering, Robotics, Embedded Systems, IoT, and Educational Tech.',
    objective:
      'Foster practical learning, creative thinking, and problem-solving by helping students build tangible technology projects.',
    approach:
      'Mentor students end-to-end so they understand not only how to assemble a project, but how technology addresses real-world challenges.',
    focusAreas: [
      'Science & Science Exhibition Projects',
      'Agriculture Engineering Projects',
      'Mechanical Engineering Projects',
      'Robotics & Automation',
      'Electronics & Embedded Systems',
      'IoT-Based Projects',
      'Educational & Innovative Tech',
    ],
    metrics: [
      { label: 'Total Projects', value: '200+', note: 'School & college students' },
      { label: 'Domains Covered', value: '7 Areas', note: 'Science to IoT & Agri' },
      { label: 'Focus', value: 'Practical', note: 'Real-world problem solving' },
      { label: 'Mindset', value: 'Creative', note: 'Mentoring next-gen creators' },
    ],
    pipeline: [
      {
        id: 'ideate',
        stage: '01 · Concept & Domain Fit',
        focus: 'Science, Agri, Mech & Tech',
        detail:
          'Helping students identify practical problem statements suited to their academic level and exhibition goals.',
        metric: 'Problem-First',
      },
      {
        id: 'build',
        stage: '02 · Prototyping & Circuits',
        focus: 'Electronics, Robotics & IoT',
        detail:
          'Guiding assembly of Arduino circuits, sensors, actuators, mechanical rigs, and embedded controllers.',
        metric: 'Hands-On',
      },
      {
        id: 'test',
        stage: '03 · Demonstration Readiness',
        focus: 'Testing & Explanation',
        detail:
          'Ensuring projects work reliably during school exhibitions, college reviews, and technical showcases.',
        metric: 'Show-Ready',
      },
      {
        id: 'learn',
        stage: '04 · Concept Mastery',
        focus: 'Empowering Young Minds',
        detail:
          'Reinforcing real understanding of how technology solves problems so students leave inspired to innovate further.',
        metric: '200+ Mentored',
      },
    ],
    highlights: [
      {
        title: 'Breadth of Technical Mentoring',
        detail:
          'Supports school science exhibitions through final-year college engineering concepts across seven distinct domains.',
      },
      {
        title: 'Bridge to Real Innovation',
        detail:
          'Turns abstract syllabus topics into working prototypes students can test, demonstrate, and explain with confidence.',
      },
    ],
  },
  {
    id: 'otomatiks-leadership',
    index: '06',
    title: 'Otomatiks Robotics Lead',
    subtitle: 'Project Team Leader · 3+ Years Robotics & Technical Education',
    period: '3+ YEARS',
    role: 'Project Team Leader',
    category: 'leadership',
    tags: ['leadership', 'projects'],
    featured: true,
    visualKind: 'otomatiks',
    heroMetric: 'Gold Coin',
    heroMetricLabel: "Founder's Excellence Award · Robotica Event",
    summary:
      'Working as Project Team Leader at Otomatiks Robotics Academy for over three years — leading project development, supporting student builders, contributing to workshops, and coordinating technical teams.',
    objective:
      'Drive impactful robotics and technical education initiatives while maintaining high execution quality across projects and workshops.',
    approach:
      'Coordinate technical teams, mentor school and college students in practical building, and explore innovative solutions across robotics, IoT, and embedded technologies.',
    focusAreas: [
      'Team Leadership & Coordination',
      'Robotics Project Development',
      'Student Practical Mentoring',
      'Robotics Workshops',
      'IoT & Embedded Exploration',
      'Project Execution',
    ],
    metrics: [
      { label: 'Tenure', value: '3+ Years', note: 'Robotics & AI field' },
      { label: 'Role', value: 'Team Lead', note: 'Project Team Leader' },
      { label: 'Recognition', value: 'Gold Coin', note: "Founder's Excellence Award" },
      { label: 'Event', value: 'Robotica', note: 'Otomatiks Robotics Academy' },
    ],
    pipeline: [
      {
        id: 'lead',
        stage: '01 · Lead Project Activities',
        focus: 'Planning & Direction',
        detail:
          'Leading and coordinating project development activities from concept planning through delivery and demonstration.',
        metric: 'Team Lead',
      },
      {
        id: 'develop',
        stage: '02 · Develop Robotics Builds',
        focus: 'Robotics, IoT & Embedded',
        detail:
          'Building robotics and technology-based projects while exploring innovative embedded and IoT approaches.',
        metric: 'Innovation',
      },
      {
        id: 'mentor',
        stage: '03 · Support Students & Workshops',
        focus: 'Practical Learning',
        detail:
          'Supporting school and college students in hands-on project development and contributing to robotics workshops.',
        metric: 'EdTech',
      },
      {
        id: 'coord',
        stage: '04 · Coordinate Execution',
        focus: 'Technical Team Alignment',
        detail:
          'Coordinating technical teams and project execution to ensure consistent outcomes across academy initiatives.',
        metric: 'Recognized',
      },
    ],
    highlights: [
      {
        title: "Founder's Excellence Award – Gold Coin",
        detail:
          'Honored during the Robotica event in recognition of excellence and contributions associated with robotics and technical initiatives.',
      },
      {
        title: 'Combined with 2 Years Office Admin',
        detail:
          'Pairs hands-on technical team leadership with strong organizational, communication, and planning discipline.',
      },
    ],
  },
  {
    id: 'domain-agriculture',
    index: '07',
    title: 'Agriculture & Geospatial',
    subtitle: 'B.E. Agriculture Engineering · QGIS · Agri-Tech Solutions',
    period: 'DOMAIN',
    role: 'Academic & Applied Domain',
    category: 'projects',
    tags: ['projects'],
    featured: false,
    visualKind: 'agri',
    heroMetric: '2018–2022',
    heroMetricLabel: 'B.E. Agriculture Engineering + Geospatial Tech',
    summary:
      'Merging an Agriculture Engineering foundation with modern technology — developing agriculture-based technology solutions, student agri-engineering projects, and QGIS geospatial applications.',
    objective:
      'Bring smart automation, sensor monitoring, and geospatial mapping into agriculture-focused challenges.',
    approach:
      'Combine formal engineering training from The Kavery College of Engineering with IoT prototyping, embedded sensors, and QGIS spatial analysis.',
    focusAreas: [
      'Agriculture Engineering',
      'Agriculture-Based Technology Solutions',
      'QGIS & Geospatial Applications',
      'Sensor-Based Monitoring',
    ],
    metrics: [
      { label: 'Degree', value: 'B.E. Agri', note: 'The Kavery College of Engg.' },
      { label: 'Mapping', value: 'QGIS', note: 'Geospatial applications' },
      { label: 'Projects', value: 'Agri-Tech', note: 'Student & sector solutions' },
      { label: 'Years', value: '2018–22', note: 'Mecheri, Salem, TN' },
    ],
    pipeline: [
      {
        id: 'agri-1',
        stage: '01 · Field Requirement Analysis',
        focus: 'Agricultural Challenges',
        detail: 'Understanding real agricultural contexts grounded in B.E. Agriculture Engineering.',
      },
      {
        id: 'agri-2',
        stage: '02 · Spatial & Tech Integration',
        focus: 'QGIS + IoT Sensors',
        detail: 'Combining geospatial mapping concepts with smart sensor-based automation solutions.',
      },
    ],
    highlights: [
      {
        title: 'Cross-Disciplinary Root',
        detail:
          'Agriculture Engineering gave me a systems-level engineering perspective that enriches every robotics and IoT project I build.',
      },
    ],
  },
  {
    id: 'domain-science',
    index: '08',
    title: 'Science & Exhibition Projects',
    subtitle: 'School-Level Practical Learning · Creative Demonstrations',
    period: 'DOMAIN',
    role: 'Project Development Area',
    category: 'projects',
    tags: ['projects'],
    featured: false,
    visualKind: 'science',
    heroMetric: 'Exhibitions',
    heroMetricLabel: 'Interactive Science & Innovation Prototypes',
    summary:
      'Developing engaging Science and Science Exhibition projects for school students that convert textbook principles into memorable working models and demonstrations.',
    objective: 'Spark curiosity, creative thinking, and early engineering intuition in young learners.',
    approach: 'Focus on visual clarity, safe practical assembly, and clear real-world explanation.',
    focusAreas: [
      'Science Exhibition Models',
      'Practical Concept Demos',
      'Creative Problem Solving',
      'Student Presentation Readiness',
    ],
    metrics: [
      { label: 'Audience', value: 'Schools', note: 'Young learners & exhibitions' },
      { label: 'Style', value: 'Working', note: 'Interactive demonstrations' },
    ],
    pipeline: [
      {
        id: 'sci-1',
        stage: '01 · Topic Selection',
        focus: 'Curiosity-Driven Concepts',
        detail: 'Turning scientific concepts into tangible, demonstrable physical models.',
      },
      {
        id: 'sci-2',
        stage: '02 · Working Demonstration',
        focus: 'Safe & Clear Execution',
        detail: 'Guiding students to assemble, test, and confidently explain the underlying science.',
      },
    ],
    highlights: [
      {
        title: 'Inspiring Next-Gen Creators',
        detail: 'Part of 200+ school and college student projects mentored across technical domains.',
      },
    ],
  },
  {
    id: 'domain-mechanical',
    index: '09',
    title: 'Mechanical & Robotics Builds',
    subtitle: 'Mechanical Engineering · Robotics & Automation Systems',
    period: 'DOMAIN',
    role: 'Project Development Area',
    category: 'projects',
    tags: ['projects'],
    featured: false,
    visualKind: 'mechanical',
    heroMetric: 'Automation',
    heroMetricLabel: 'Mechanical Engineering & Robotics Design',
    summary:
      'Supporting mechanical engineering, robotics design, and automation projects that unite physical mechanisms with electronic control and smart automation concepts.',
    objective: 'Bridge mechanical structure with microcontroller intelligence for responsive automation.',
    approach: 'Design robust working mechanisms paired with clean Arduino/embedded circuit integration.',
    focusAreas: [
      'Mechanical Engineering Projects',
      'Robotics Design & Development',
      'Smart Automation Concepts',
      'Control Integration',
    ],
    metrics: [
      { label: 'Focus', value: 'Robotics', note: 'Automation & mechanics' },
      { label: 'Audience', value: 'Colleges', note: 'Engineering & school builds' },
    ],
    pipeline: [
      {
        id: 'mech-1',
        stage: '01 · Mechanism Design',
        focus: 'Structure & Motion',
        detail: 'Planning practical mechanical assemblies capable of repeatable demonstration.',
      },
      {
        id: 'mech-2',
        stage: '02 · Electronic Control',
        focus: 'Smart Automation',
        detail: 'Wiring actuators, controllers, and sensors to automate physical tasks.',
      },
    ],
    highlights: [
      {
        title: 'Hands-On Engineering',
        detail: 'Combines physical fabrication thinking with embedded electronics and control logic.',
      },
    ],
  },
  {
    id: 'domain-embedded-iot',
    index: '10',
    title: 'Electronics, Embedded & IoT',
    subtitle: 'Arduino · Microcontrollers · Wireless Sensors & Prototyping',
    period: 'DOMAIN',
    role: 'Core Technical Domain',
    category: 'projects',
    tags: ['projects'],
    featured: false,
    visualKind: 'embedded',
    heroMetric: 'Core Stack',
    heroMetricLabel: 'Microcontrollers, Circuits & Connected Sensors',
    summary:
      'Core specialization spanning Arduino-based development, microcontroller projects, electronic circuit integration, sensor-based systems, hardware prototyping, and wireless control.',
    objective: 'Build reliable connected hardware systems tailored to practical automation and monitoring needs.',
    approach: 'End-to-end prototyping from breadboard circuit design to wireless sensor communication.',
    focusAreas: [
      'Arduino-Based Development',
      'Microcontroller-Based Projects',
      'Electronic Circuit Integration',
      'Sensor-Based Systems',
      'Wireless Communication & Control',
      'Hardware Prototyping',
    ],
    metrics: [
      { label: 'Core', value: 'Embedded', note: 'Arduino & microcontrollers' },
      { label: 'Connectivity', value: 'IoT', note: 'Wireless sensor control' },
    ],
    pipeline: [
      {
        id: 'emb-1',
        stage: '01 · Circuit & Sensor Integration',
        focus: 'Hardware Prototyping',
        detail: 'Integrating microcontrollers, sensors, and power circuits cleanly for stable operation.',
      },
      {
        id: 'emb-2',
        stage: '02 · Wireless Control Logic',
        focus: 'Connected IoT Systems',
        detail: 'Enabling wireless communication, monitoring, and smart control across real-world builds.',
      },
    ],
    highlights: [
      {
        title: 'Foundation of Salem IoT & U Fill Academy',
        detail: 'Core technical pillar powering both practical student projects and sector prototypes.',
      },
    ],
  },
  {
    id: 'domain-edtech-apps',
    index: '11',
    title: 'Educational & App Solutions',
    subtitle: 'Mobile Apps · Web Apps · Animation · EdTech Innovation',
    period: 'DOMAIN',
    role: 'Software & EdTech Area',
    category: 'projects',
    tags: ['projects'],
    featured: false,
    visualKind: 'edtech',
    heroMetric: 'EdTech + App',
    heroMetricLabel: 'Software, Web, Mobile & Animation Solutions',
    summary:
      'Developing mobile applications, web-based applications, animation development initiatives, and educational technology tools designed to make learning interactive and accessible.',
    objective: 'Pair hardware expertise with approachable software experiences for students and end users.',
    approach: 'Design intuitive educational applications and digital solutions centered on clarity and engagement.',
    focusAreas: [
      'Mobile Application Development',
      'Web-Based Applications',
      'Animation Development',
      'Educational Applications',
      'Educational Technology',
    ],
    metrics: [
      { label: 'Platforms', value: 'Web + App', note: 'Interactive digital builds' },
      { label: 'Media', value: 'Animation', note: 'Creative visual learning' },
    ],
    pipeline: [
      {
        id: 'ed-1',
        stage: '01 · Experience Design',
        focus: 'Educational Accessibility',
        detail: 'Framing digital tools around intuitive understanding and student engagement.',
      },
      {
        id: 'ed-2',
        stage: '02 · App & Web Delivery',
        focus: 'Functional Interfaces',
        detail: 'Building web, mobile, and animated educational experiences that complement physical projects.',
      },
    ],
    highlights: [
      {
        title: 'Making Technology Accessible',
        detail: 'Directly reflects my vision of turning complex engineering ideas into engaging learning tools.',
      },
    ],
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'otomatiks',
    period: '3+ YEARS · ROBOTICS & AI',
    organization: 'Otomatiks Robotics Academy',
    role: 'Project Team Leader',
    location: 'Tamil Nadu, India',
    summary:
      'Working in the robotics and technical education field for over three years — contributing to project development, technical training, workshops, and educational initiatives.',
    highlights: [
      'Leading and coordinating project development activities.',
      'Developing robotics and technology-based projects.',
      'Supporting school and college students in practical project development.',
      'Contributing to robotics workshops and technical learning activities.',
      'Exploring innovative solutions using robotics, IoT, and embedded technologies.',
      'Coordinating technical teams and project execution.',
    ],
    tags: ['Robotics', 'Project Leadership', 'IoT', 'Embedded Systems', 'Workshops', 'Mentoring'],
  },
  {
    id: 'office-admin',
    period: '2 YEARS · OPERATIONS',
    organization: 'Office Administration',
    role: 'Administrative Coordinator',
    location: 'Tamil Nadu, India',
    summary:
      'Two years of experience in Office Administration, contributing to administrative coordination, organizational activities, and day-to-day operational management.',
    highlights: [
      'Managed administrative coordination and organizational workflows.',
      'Supported day-to-day operational management and planning.',
      'Strengthened communication, documentation, planning, and management skills that now power three entrepreneurial ventures.',
    ],
    tags: ['Administration', 'Operations', 'Planning', 'Communication', 'Management'],
  },
]

export const EXPERTISE_GROUPS: ExpertiseGroup[] = [
  {
    id: 'robotics-embedded',
    code: '01 / ROBOTICS & EMBEDDED SYSTEMS',
    title: 'Robotics & Embedded Systems',
    note: 'Designing intelligent physical systems from microcontroller circuits to full robotics builds.',
    items: [
      { name: 'Arduino-Based Development', tag: 'Core' },
      { name: 'Microcontroller-Based Projects', tag: 'Core' },
      { name: 'Embedded Systems', tag: 'Core' },
      { name: 'Robotics Design and Development', tag: 'Core' },
      { name: 'Electronic Circuit Integration', tag: 'Applied' },
    ],
  },
  {
    id: 'ai-tech',
    code: '02 / ARTIFICIAL INTELLIGENCE & TECHNOLOGY',
    title: 'Artificial Intelligence & Technology',
    note: 'Bridging AI concepts with smart automation, education, and practical problem solving.',
    items: [
      { name: 'Artificial Intelligence', tag: 'Core' },
      { name: 'Educational Technology', tag: 'Core' },
      { name: 'Smart Automation Concepts', tag: 'Applied' },
      { name: 'Technology-Based Problem Solving', tag: 'Core' },
    ],
  },
  {
    id: 'iot-hardware',
    code: '03 / IoT & HARDWARE DEVELOPMENT',
    title: 'IoT & Hardware Development',
    note: 'Prototyping connected sensors, wireless control systems, and practical IoT hardware.',
    items: [
      { name: 'Internet of Things (IoT)', tag: 'Core' },
      { name: 'Hardware Prototyping', tag: 'Core' },
      { name: 'Sensor-Based Systems', tag: 'Core' },
      { name: 'Wireless Communication & Control', tag: 'Applied' },
    ],
  },
  {
    id: 'software-apps',
    code: '04 / SOFTWARE & APPLICATION DEVELOPMENT',
    title: 'Software & Application Development',
    note: 'Building accessible web, mobile, animated, and educational digital experiences.',
    items: [
      { name: 'Mobile Application Development', tag: 'Applied' },
      { name: 'Web-Based Applications', tag: 'Applied' },
      { name: 'Animation Development', tag: 'Applied' },
      { name: 'Educational Applications', tag: 'Core' },
    ],
  },
  {
    id: 'agri-geo',
    code: '05 / AGRICULTURE & GEOSPATIAL',
    title: 'Agriculture & Geospatial Technology',
    note: 'Connecting an Agriculture Engineering foundation with geospatial mapping and agri-tech.',
    items: [
      { name: 'Agriculture Engineering', tag: 'Degree' },
      { name: 'Agriculture-Based Tech Solutions', tag: 'Applied' },
      { name: 'QGIS & Geospatial Applications', tag: 'Applied' },
    ],
  },
]

export const CORE_STRENGTHS = [
  'Robotics and Project Development',
  'Technical Education and Training',
  'Innovative Problem Solving',
  'Team Leadership and Coordination',
  'Entrepreneurship and Business Development',
  'Practical Learning and Mentoring',
  'Cross-Disciplinary Engineering',
  'Administrative and Organizational Skills',
]

export const EDUCATION: EducationEntry[] = [
  {
    id: 'be-agri',
    level: 'UNDERGRADUATE DEGREE',
    degree: 'Bachelor of Engineering – Agriculture Engineering',
    institution: 'The Kavery College of Engineering',
    location: 'Mecheri, Salem, Tamil Nadu',
    period: '2018–2022',
    note: 'Gained an academic foundation in engineering principles and agriculture-related technologies. My passion for engineering and innovation encouraged me to expand my knowledge into Robotics, Artificial Intelligence, Embedded Systems, and IoT.',
  },
  {
    id: 'hsc',
    level: 'HIGHER SECONDARY (CLASSES XI–XII)',
    degree: 'Higher Secondary Education',
    institution: 'Sri Jyothi Vidyalaya Hi-Tech Matriculation Higher Secondary School',
    location: 'Salem, Tamil Nadu',
    note: 'Completed Classes XI–XII at the upgraded higher secondary institution.',
  },
  {
    id: 'school',
    level: 'SCHOOL EDUCATION (LKG–CLASS X)',
    degree: 'Matriculation School Education',
    institution: 'Sri Jyothi Vidyalaya Matriculation Higher Secondary School',
    location: 'Karuppur, Salem, Tamil Nadu',
    note: "Completed schooling from LKG through Class X here. The institution's name was subsequently changed for the higher secondary classes.",
  },
]

export const AWARDS: AwardItem[] = [
  {
    code: 'A—01',
    title: 'Young Startup Entrepreneur Award',
    issuer: 'Jackie Book of World Records',
    detail: 'Recognized for entrepreneurial initiatives and contributions to startup development.',
  },
  {
    code: 'A—02',
    title: "Founder's Excellence Award – Gold Coin",
    issuer: 'Otomatiks Robotics Academy',
    event: 'Robotica Event',
    detail:
      'Received during the Robotica event in recognition of excellence and contributions associated with robotics and technical initiatives.',
  },
]

export const VENTURES_SUMMARY = [
  {
    name: 'U Fill Academy',
    role: 'Founder',
    tagline: 'Technical education & practical skill development',
    areas: [
      'Artificial Intelligence',
      'Robotics',
      'Application Development',
      'Animation Development',
      'Abacus',
      'Embedded Systems',
      'Internet of Things (IoT)',
    ],
  },
  {
    name: 'Aspire Academy',
    role: 'Founder',
    tagline: 'Educational support & personal skill development',
    areas: ['Spoken English', 'Handwriting', 'Additional Educational & Skill Programs'],
  },
  {
    name: 'Salem IoT',
    role: 'Founder',
    tagline: 'Technology venture & project development centre',
    areas: ['Technology Projects', 'Practical Implementation', 'Project Technical Support'],
  },
]
