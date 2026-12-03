// All words on the site. Edit here; components only read these exports.

export const site = {
  name: 'Abdullah Karim Dimah',
  title: 'Electrical & Electronic Engineering · UMaT',
  tagline:
    'I install and test electrical systems, teach Arduino and electronics, and lead community education projects. My goal is power systems engineering in protection and relays.',
  summary: [
    'I am a final-year engineering student at the University of Mines and Technology, Tarkwa, and I like turning problems people face into practical solutions.',
    'I have wired houses with Find X Power Systems, taught Arduino to hundreds of students, built backend systems, and co-founded an education program in my home district. I want to become a power systems engineer in protection and relays, with my theory backed by real site experience.',
  ],
  email: 'karimdimahabdullah0@gmail.com', // owner types their public contact address here (Task 11, Step 1); empty hides the link
  location: 'Tarkwa, Ghana',
  cv: '/cv.pdf', // built from cv/cv.html by: node scripts/build-cv.mjs
  linkedin: '',
  github: '',
  updated: '2026-12-03',
}

export const education = [
  { school: 'University of Mines and Technology (UMaT), Tarkwa', detail: 'BSc Electrical and Electronic Engineering · 2023 to 2027 (expected) · CWA 80.20, First Class', logo: '/logos/umat.png' },
  { school: 'Nandom Senior High School, Nandom', detail: 'General Science · 2017 to 2020', logo: '/logos/nandom-shs.png' },
]

export const stats = [
  { value: 250, suffix: '+', label: 'basic school students mentored through the Zanne program' },
  { value: 1000, suffix: '+', label: 'voters registered by our team in 2024' },
  { value: 200, suffix: '+', label: 'senior high students taught Arduino with WAAW' },
  { value: 80.2, decimals: 2, label: 'cumulative weighted average after Year 3 (First Class)' },
]

export const experience = [
  {
    id: 'find-x',
    role: 'Electrical Installation Intern, now part-time',
    org: 'Find X Power Systems',
    period: 'Sep 2026 to present',
    bullets: [
      'Wired sockets, lighting, water heaters, and fan and AC switches on a guest-house project, then finished most of the remaining rooms on my own.',
      'Installed a distribution board, earthed a full house, ran continuity and earth tests, and helped install two supply poles.',
    ],
    skills: ['Domestic wiring', 'Earthing', 'Testing', 'Pole installation'],
    project: 'find-x-power',
  },
  {
    id: 'era-tech',
    role: 'Technician & Training Executive',
    org: 'ERA Axis',
    period: 'Nov 2026 to Jul 2027',
    bullets: [
      'Inspect and troubleshoot Arduino kits and ERA dev boards before and after every session.',
      'Prepare session guides and projects, brief tutors, and run a feedback process for facilitators and students.',
    ],
    skills: ['Hardware troubleshooting', 'Session planning'],
    project: 'era-axis',
  },
  {
    id: 'era-facilitator',
    role: 'STEM/Robotics Facilitator',
    org: 'ERA Axis',
    period: 'Jun 2026 to Jun 2027',
    bullets: [
      'Teach Arduino to 50+ students from Years 1 to 4 in two 2-hour sessions every week.',
      'Mentor two student teams; led a 4-member team that built an automatic irrigation system for dry-season crops.',
    ],
    skills: ['Arduino', 'Teaching', 'Mentoring'],
    project: 'era-axis',
  },
  {
    id: 'waaw',
    role: 'Project Engineer & Arduino Instructor',
    org: 'WAAW Foundation',
    period: 'Jun to Aug 2026',
    bullets: [
      'Taught Arduino to 200+ senior high students, over 60% of them female, using a sonar prototype our team built.',
      'Ran light-sensing and automatic-dustbin sessions at one junior high and three basic schools.',
    ],
    skills: ['Arduino', 'Prototyping', 'STEM outreach'],
    project: 'waaw',
  },
  {
    id: 'electoral',
    role: 'Presiding Officer · Coalition Officer · Data Entry Clerk',
    org: 'Electoral Commission of Ghana',
    period: '2024',
    bullets: [
      'Led a 4-member polling station team in the 2024 presidential and parliamentary elections.',
      'Our registration team registered 1,000+ voters across Sissala East and the Tumu area, 30% more than in previous registration years.',
    ],
    skills: ['Team leadership', 'Data entry', 'Community outreach'],
    project: 'electoral-2024',
  },
  {
    id: 'zanne',
    earlier: true,
    role: 'Co-Founder & Base Manager',
    org: 'Zanne Educational Program',
    period: '2020 to 2023',
    bullets: ['Co-founded and ran an initiative in Tumu that mentored 250+ final-year basic school students.'],
    skills: ['Leadership', 'Program management'],
    project: 'zanne',
  },
  {
    id: 'teaching',
    earlier: true,
    role: 'Teacher & Tutor',
    org: 'Grace Provider Academy · Fountain Gate International School',
    period: '2020 to 2023',
    bullets: [
      'Taught Integrated Science to 200+ JHS students and launched a schoolwide quiz competition.',
      'Taught 50+ Basic 6 learners and typed, formatted and proofread all of the school’s examination papers.',
    ],
    skills: ['Science teaching', 'Classroom management'],
    project: 'teaching',
  },
  {
    id: 'ymp',
    earlier: true,
    role: 'Member of Parliament · Club General Secretary',
    org: 'Youth Model Parliament, Nandom SHS',
    period: '2019 to 2020',
    bullets: [
      'Reviewed national policies and reported back to authorities at Sissala East district level.',
      'Wrote to the school administration to organise mathematics and science competitions.',
    ],
    skills: ['Policy review', 'Public speaking'],
    project: null,
  },
]

export const projects = [
  {
    slug: 'find-x-power',
    title: 'Find X Power Systems',
    org: 'Find X Power Systems',
    role: 'Electrical installation intern, now part-time',
    period: 'Sep 2026 to present',
    year: '2026',
    summary:
      'Find X Power Systems is a start-up electrical installation company. I joined as an intern on 1 September 2026 and stayed on part-time after the internship ended on 9 October. Most of my work has been on a guest-house project and on new houses.',
    contributions: [
      'Learned by watching a technician, then took my own share of the wiring on the guest-house project. I was later trusted to finish almost all of the remaining rooms on my own.',
      'Wired and installed power sockets, lighting, water heaters, and fan and air-conditioner switches; fitted fans and light fittings, including chandeliers.',
      'Installed and connected a consumer distribution board and completed the earthing of a full house.',
      'Ran continuity and earth tests on the installed wiring.',
      'Chiselled for conduit on new houses and on changes customers asked for.',
      'Helped install two poles to supply a consumer’s home: dug the holes, raised the poles, fixed the cross-arms, ran the conductors and, under supervision, connected them to the line.',
    ],
    impact: [
      'Most of the guest house’s final rooms wired on my own',
      'A full-house earthing system completed',
      'Two poles installed for a new consumer connection',
    ],
    skills: ['Domestic wiring', 'Distribution boards', 'Earthing', 'Continuity & earth testing', 'Conduit chiselling', 'Pole installation', 'Reading electrical drawings'],
  },
  {
    slug: 'era-axis',
    title: 'ERA Axis STEM & Robotics',
    org: 'ERA Axis',
    role: 'STEM/Robotics facilitator; Technician & Training Executive',
    period: 'Jun 2026 to Jul 2027',
    year: '2026',
    summary:
      'ERA Axis is an ed-tech company that partners with Mastercard to teach STEM to more than 8,000 learners at universities including KNUST and UMaT. I run Arduino sessions at UMaT and look after the kits and session plans the other facilitators use.',
    contributions: [
      'Teach Arduino to 50+ students from Years 1 to 4 in two 2-hour sessions every week, from the fundamentals up to projects that solve real problems.',
      'Mentor two teams of five students through the courses they find difficult.',
      'Led a 4-member team that built an automatic irrigation system for dry-season crops.',
      'Inspect ERA dev boards and Arduino kits before they go out and when they come back, and troubleshoot faulty kits before sessions.',
      'Prepare the teaching guide and project for each session and brief tutors beforehand.',
      'Set up a feedback process for facilitators and students to improve the sessions.',
    ],
    impact: ['50+ students taught every week', '2 student teams mentored', 'Commended by ERA Axis for keeping the club and its sessions running'],
    skills: ['Arduino', 'Teaching & facilitation', 'Mentoring', 'Hardware troubleshooting', 'Session planning'],
  },
  {
    slug: 'waaw',
    title: 'WAAW Foundation: Women in STEM',
    org: 'WAAW Foundation',
    role: 'Project engineer & Arduino instructor',
    period: 'Jun to Aug 2026',
    year: '2026',
    summary:
      'WAAW Foundation works to bring more girls and young women into STEM. Our university team built working prototypes and took them into senior high, junior high and basic schools to teach the electronics and code behind them.',
    contributions: [
      'As the Arduino programmer on a team of 11, built a sonar prototype and taught Arduino fundamentals to over 200 students at FIASEC Senior High School, over 60% of them female, walking them through the sonar code.',
      'At the science tutor’s request, explained the project on video to the school’s two senior prefects and answered their questions.',
      'Taught 40+ junior high students at UBAS, Tarkwa, to build an LDR circuit that switches a light on at night and off in the day, and linked it to automatic street lighting.',
      'Built an automatic dustbin prototype with my team and demonstrated it to 40+ students at each of three basic schools in Bogoso, leading the full session at Bogoso Islamic Basic School.',
    ],
    impact: ['200+ SHS students taught Arduino, over 60% female', '40+ JHS students built a light-sensing circuit', 'Invited back by the schools to teach STEM'],
    skills: ['Arduino programming', 'Circuit wiring & simulation', 'Prototype development', 'STEM teaching', 'Public demonstration'],
  },
  {
    slug: 'zanne',
    title: 'Zanne Educational Program',
    org: 'Zanne Educational Program, Tumu',
    role: 'Co-founder & base manager',
    period: '2020 to 2023',
    year: '2020',
    summary: 'A community education initiative in Tumu that I co-founded to mentor final-year basic school students preparing for the BECE.',
    contributions: [
      'Co-founded the program and managed its base in Tumu for three years.',
      'Mentored 250+ final-year basic school students.',
      'Taught practical science to 60+ BECE candidates.',
      'Organised the supply of sanitary pads to 30+ girls.',
    ],
    impact: ['250+ students mentored', '60+ BECE candidates taught practical science', '30+ girls supplied with sanitary pads'],
    skills: ['Leadership', 'Program management', 'Science teaching', 'Mentoring', 'Community outreach'],
  },
  {
    slug: 'mastercard',
    title: 'Mastercard Community Development Project',
    org: 'Mastercard community development project',
    role: 'Instructor',
    period: '2021 to 2022',
    year: '2021',
    summary: 'A community development project for women and teenagers that taught practical production skills.',
    contributions: ['Trained 12+ women to produce liquid soap and shower gel.'],
    impact: ['12+ women trained in liquid soap and shower-gel production'],
    skills: ['Practical training', 'Community development'],
  },
  {
    slug: 'time-project',
    title: 'TIME Project',
    org: 'TIME Project',
    role: 'Instructor & slide designer',
    period: '2021 to 2022',
    year: '2021',
    summary: 'A project that prepared final-year WASSCE candidates to use their CASIO calculators well in the mathematics exam.',
    contributions: [
      'Taught WASSCE candidates to use CASIO calculators effectively in mathematics examinations.',
      'Designed the slide decks used in the lessons, built around the Calmatics calculator textbook.',
    ],
    impact: ['Final-year WASSCE candidates trained in exam calculator technique'],
    skills: ['Teaching', 'Slide design', 'Mathematics'],
  },
  {
    slug: 'teaching',
    title: 'Grace Provider Academy & Fountain Gate',
    org: 'Grace Provider Academy · Fountain Gate International School',
    role: 'Teacher & tutor',
    period: '2020 to 2023',
    year: '2020',
    summary: 'Before university I taught at two schools: Integrated Science at Grace Provider Academy and Basic 6 at Fountain Gate International School.',
    contributions: [
      'Taught Integrated Science to 200+ JHS students and served as Form Master for 50+.',
      'Ran extra classes so final-year students finished the syllabus before their exams.',
      'Started a schoolwide quiz competition between classes at different levels.',
      'Taught 50+ Basic 6 learners at Fountain Gate and typed, formatted and proofread all of the school’s examination papers.',
    ],
    impact: ['200+ JHS students taught Integrated Science', '50+ Basic 6 learners taught', 'Schoolwide quiz competition launched'],
    skills: ['Science teaching', 'Classroom management', 'Event organisation', 'Exam preparation'],
  },
  {
    slug: 'rentit',
    title: 'RentIt: TechCrush capstone',
    org: 'TechCrush Scholars Program',
    role: 'Backend developer',
    period: '2026',
    year: '2026',
    summary:
      'RentIt is an equipment rental web app built by a team of 60+ TechCrush scholars. Users list items for rent and rent from each other, with separate renter, owner and admin roles.',
    contributions: [
      'Built the rental lifecycle logic that moves a rental through its stages, such as a request being approved or a return being confirmed, and checks each step.',
      'Designed REST endpoints and tested them in Postman.',
      'Worked in Git alongside a team of 60+.',
    ],
    impact: ['Graded and ranked among the cohort’s capstone projects', 'Completed the 15-week backend development bootcamp with a certificate'],
    skills: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'Git', 'Postman'],
  },
  {
    slug: 'unihubs',
    title: 'UNIHUBS (Erasmus+)',
    org: 'UNIHUBS Project, EU-funded Erasmus+',
    role: 'Team lead, business development',
    period: 'Aug to Sep 2026',
    year: '2026',
    summary:
      'UNIHUBS is an EU-funded Erasmus+ project linking universities with industry on digital skills, entrepreneurship and job readiness. It ran a brokerage event and a five-week innovation program.',
    contributions: [
      'Engaged with 30+ industry mentors on digital skills, virtual mobility and the gig economy at the brokerage event.',
      'Led a team of 5 through the five-week innovation program to propose an auto-rickshaw ride service for students on campus.',
      'Used the Business Model Canvas to define customer segments, revenue streams and costs, and presented the proposal to the international UNIHUBS panel.',
    ],
    impact: ['Pitched to an international panel', 'Earned the program completion certificate'],
    skills: ['Business Model Canvas', 'Pitch development', 'Digital marketing strategy', 'Team leadership'],
  },
  {
    slug: 'electoral-2024',
    title: 'Electoral Commission of Ghana, 2024',
    org: 'Electoral Commission of Ghana',
    role: 'Presiding officer, coalition officer, data entry clerk',
    period: '2024',
    year: '2024',
    summary: 'During the 2024 voter registration and general election I worked with the Electoral Commission in the Sissala East district of the Upper West Region.',
    contributions: [
      'As a data entry clerk in voter registration, entered voter details and generated voter ID cards. I was kept on as the sole clerk for the final phase because of my daily registration records.',
      'As coalition officer and co-lead for the Bujan and Challu electoral areas, organised a candidates’ forum observed by a chief and an assembly member, and interpreted between English and the local dialect.',
      'Served on a five-person panel verifying applications for assembly member and unit committee posts, and caught an error the rest of the team had missed.',
      'As presiding officer for a polling station, led a team of 4 and secured furniture from a nearby school when none had arrived on election morning.',
      'Finished collation first at my station, then helped the district collate results from other presiding officers.',
    ],
    impact: ['1,000+ voters registered by our team, 30% more than previous registration years (per the Commission’s supervisor)', 'Polling station results submitted first', 'Retained as sole clerk for the final registration phase'],
    skills: ['Team leadership', 'Electoral procedures', 'Data entry & verification', 'Community outreach', 'Interpretation'],
  },
]

const c = (name, sem) => ({ name, sem })

export const courseGroups = [
  {
    title: 'Power & Machines',
    courses: [
      c('Applied Electricity', 'Y1 S1'), c('Transformers & DC Machines', 'Y2 S1'), c('AC Machines', 'Y3 S1'),
      c('Power Generation & Supply', 'Y3 S1'), c('Power Electronics', 'Y3 S1'), c('Utilisation of Electrical Power', 'Y3 S2'),
      c('Power System Protection & Control', 'Y4 S1'), c('High Voltage Engineering', 'Y4 S1'),
    ],
  },
  {
    title: 'Electronics & Control',
    courses: [
      c('Basic Electronics', 'Y1 S2'), c('Instruments & Measurements', 'Y1 S2'), c('Linear Electronics', 'Y2 S1'),
      c('Circuit Theory', 'Y2 S2'), c('Digital Electronics', 'Y2 S2'), c('Industrial Electronics', 'Y2 S2'),
      c('Electromagnetic Field Theory', 'Y2 S2'), c('Control Systems', 'Y3 S1'), c('Signals & Systems', 'Y3 S2'),
      c('Microprocessors & Digital Control Systems', 'Y3 S2'),
    ],
  },
  {
    title: 'Computing',
    courses: [
      c('Introduction to Computing', 'Y1 S1'), c('Introduction to Computer Programming', 'Y1 S1'), c('Object-Oriented Programming', 'Y1 S2'),
      c('Programming in MATLAB/Simulink', 'Y2 S1'), c('Programming in LabVIEW', 'Y2 S1'), c('AI in Engineering', 'Y3 S1'),
      c('Data Science & Machine Learning', 'Y3 S2'),
    ],
  },
  {
    title: 'Mathematics',
    courses: [
      c('Linear Algebra', 'Y1 S1'), c('Calculus', 'Y1 S2'), c('Differential Equations', 'Y2 S1'),
      c('Mathematical Analysis', 'Y2 S2'), c('Numerical Analysis', 'Y3 S1'), c('Probability & Statistics', 'Y3 S1'),
    ],
  },
  {
    title: 'Engineering Practice',
    courses: [
      c('Technical Drawing', 'Y1 S1'), c('Electrical Engineering Drawing', 'Y1 S1'), c('Basic Mechanics', 'Y1 S1'),
      c('Engineering Drawing', 'Y1 S2'), c('Strength of Materials', 'Y1 S2'), c('Basic Materials Science', 'Y1 S2'),
      c('Thermodynamics', 'Y2 S1'), c('Workshop Technology & Practice', 'Y2 S1'), c('Fluid Mechanics', 'Y2 S2'),
      c('Engineering Practice', 'Y2 S2'), c('Research Methods & Ethics', 'Y3 S2'), c('Field Trip & Technical Report Writing', 'Y3 S2'),
    ],
  },
  {
    title: 'General',
    general: true,
    courses: [
      c('Basic French I', 'Y1 S1'), c('Communication Skills I', 'Y1 S1'), c('Basic French II', 'Y1 S2'),
      c('Communication Skills II', 'Y1 S2'), c('General Psychology', 'Y2 S1'), c('Critical Thinking & Integrated Thought', 'Y2 S2'),
      c('Environmental Management', 'Y3 S1'), c('Basic Communication & Systems', 'Y3 S2'), c('Business Entrepreneurship', 'Y3 S2'),
    ],
  },
]

// Shown first in Courses: the path toward power systems protection and relay engineering.
export const focusCourses = [
  'Power System Protection & Control',
  'High Voltage Engineering',
  'Power Generation & Supply',
  'Power Electronics',
  'AC Machines',
  'Transformers & DC Machines',
  'Control Systems',
  'Utilisation of Electrical Power',
]

export const certificates = [
  { slug: 'era-axis', title: 'Software Development Bootcamp', issuer: 'ERA Axis', date: '13 Oct 2026', file: '/certificates/era-axis-software-development.pdf', logo: '/logos/era-axis.png' },
  { slug: 'techcrush', title: 'Backend Development (15-week bootcamp)', issuer: 'TechCrush', date: '22 Oct 2026', file: '/certificates/techcrush-backend-development.pdf', logo: '/logos/techcrush.png' },
  { slug: 'waaw', title: 'Certificate of Recognition: inspiring the girl child to pursue STEM in Ghana', issuer: 'WAAW Foundation', date: '2026', file: '/certificates/waaw-recognition.jpg', logo: '/logos/waaw.png' },
  { slug: 'ymp', title: 'Member of Parliament, Sissala East (appointment)', issuer: 'Youth Model Parliament', date: '27 Sep 2022', file: '/certificates/youth-model-parliament-appointment.pdf', logo: '/logos/ymp.png' },
  { slug: 'unicef', title: 'Engaged and Heard! Training on Adolescent Participation and Civic Engagement', issuer: 'UNICEF', date: '22 Sep 2022', file: '/certificates/unicef-engaged-and-heard.pdf', logo: '/logos/unicef.png' },
  { slug: 'science-maths-club', title: 'Certificate of Honour: General Secretary & Competitor', issuer: 'Science & Maths Club, Nandom SHS', date: '2019/2020 academic year', file: '/certificates/science-maths-club-honour.pdf', logo: '/logos/nandom-shs.png' },
  { slug: 'yel-citation', title: 'Citation for exceptional performance', issuer: 'Youth Excellence League, The BEIGE Foundation', date: '', file: '/certificates/yel-citation.jpg', logo: '/logos/yel.png' },
]

export const skills = [
  {
    title: 'Electrical installation',
    size: 'large',
    summary: 'Domestic wiring and testing on live sites, learned from technicians and then done on my own.',
    points: [
      'Sockets, lighting, water heaters, fan and AC circuits',
      'Consumer distribution boards and full-house earthing',
      'Continuity and earth testing',
      'Pole installation and conductor stringing',
      'Reading electrical engineering drawings',
    ],
    evidence: { text: 'Find X Power Systems', project: 'find-x-power' },
  },
  {
    title: 'Embedded systems & Arduino',
    size: 'large',
    summary: 'Prototypes built with sensors and Arduino, then taught to hundreds of students.',
    points: ['Sonar system', 'LDR street-light switch', 'Automatic dustbin', 'Automatic irrigation for dry-season crops'],
    image: '/media/waaw/01.webp',
    evidence: { text: 'WAAW Foundation', project: 'waaw' },
  },
  {
    title: 'Backend development',
    size: 'small',
    summary: 'Rental lifecycle logic for a team-built web app.',
    tools: ['Node.js', 'Express', 'MongoDB', 'REST APIs', 'Git', 'Postman'],
    evidence: { text: 'RentIt', project: 'rentit' },
  },
  {
    title: 'Engineering software',
    size: 'small',
    summary: 'Simulation, design and analysis tools from coursework.',
    tools: ['MATLAB & Simulink', 'NI LabVIEW', 'Proteus', 'ProfiCAD', 'Minitab', 'Python', 'C++ (basic)'],
    evidence: { text: 'UMaT coursework', href: '#courses' },
  },
  {
    title: 'Teaching',
    size: 'small',
    summary: 'Science and Arduino classes for basic, junior high and senior high students.',
    tools: ['Lesson planning', 'Slide design', 'Exam preparation'],
    evidence: { text: 'School teaching', project: 'teaching' },
  },
  {
    title: 'Leadership',
    size: 'small',
    summary: 'Co-founded an education program and led election and project teams.',
    tools: ['Program management', 'Team leadership', 'Community outreach'],
    evidence: { text: 'Zanne Educational Program', project: 'zanne' },
  },
]
