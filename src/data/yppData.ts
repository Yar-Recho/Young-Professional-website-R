import {
  DocumentCategory,
  DocumentItem,
  EventItem,
  FaqItem,
  GalleryItem,
  NavItem,
  NewsItem,
} from '../types/ypp';

export const BRAND_MESSAGE = 'EMPOWERING YOUNG PROFESSIONALS. TRANSFORMING PUBLIC SERVICE.';

export const IMAGES = {
  hero: '/assets/aistudio/PIC_1__2__9911d6fe.png',
  officeTeam: '/src/assets/images/hero_ypp_professionals_1796635876854.jpg',
  aboutLeadership: '/assets/aistudio/PIC_1__3__cd6c22b4.png',
  structureWorkshop: '/src/assets/images/structure_workshop_collaboration_1796635877034.jpg',
  impactLaunch: '/assets/aistudio/PIC_1__5__7fe60ec7.jpeg',
  galleryOrientation: '/assets/aistudio/pic_6_47ca17d4.jpeg',
  galleryResearch: '/src/assets/images/gallery_policy_research_1796635877726.jpg',
  recruitmentStage: '/assets/aistudio/PIC_1__1__f7013b32.png',
  mobilizationBanner: '/assets/aistudio/PIC_1_4__6c935c7a.jpeg',
  emblem: '/assets/aistudio/image_9ecb2916.png',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About the Programme' },
  { id: 'structure', label: 'Programme Structure' },
  { id: 'results', label: 'Results & Impact' },
  { id: 'resources', label: 'Resources & Contact' },
];

export const YPP_GLANCE_ITEMS = [
  {
    label: 'Parent Project',
    value: 'BIFEPS',
    detail: 'Building Institutional Foundations for an Effective Public Service',
  },
  {
    label: 'Funding Partner',
    value: 'World Bank',
    detail: 'Financing partner supporting the parent BIFEPS project',
  },
  {
    label: 'Project Ownership',
    value: 'Government of South Sudan',
    detail: 'Nationally owned public sector capacity initiative',
  },
  {
    label: 'Coordinating Institution',
    value: 'MoPS&HRD',
    detail: 'Ministry of Public Service and Human Resource Development',
  },
  {
    label: 'Programme Status',
    value: 'Launched',
    detail: 'Confirmed launch milestone under BIFEPS',
  },
];

export const WHY_YPP_MATTERS = [
  {
    index: '01',
    title: 'Strengthening Public Institutions',
    description:
      'Injecting trained, motivated early-career talent into ministries and agencies helps reinforce core administrative and operational capabilities.',
  },
  {
    index: '02',
    title: 'Introducing New Ideas & Innovation',
    description:
      'Young graduates bring contemporary analytical approaches, digital fluency, and fresh perspectives to public sector problem-solving.',
  },
  {
    index: '03',
    title: 'Improving Institutional Efficiency',
    description:
      'Dedicated professional development equips emerging civil servants to support structured workflows, timely reporting, and evidence-based administration.',
  },
  {
    index: '04',
    title: 'Developing Future Public Service Leaders',
    description:
      'Guided exposure to public administration nurtures ethical, capable professionals prepared to steward public institutions over the long term.',
  },
  {
    index: '05',
    title: 'Supporting Sustainable Institutional Development',
    description:
      'Establishing a merit-based talent pipeline ensures continuity of institutional knowledge and progressive renewal across the civil service.',
  },
];

export const KEY_FEATURES = [
  {
    index: '01',
    title: 'Merit-Based Recruitment',
    status: 'Proposed Programme Feature · Subject to PMU Confirmation',
    description:
      'Transparent, competitive selection principles designed to attract qualified young South Sudanese graduates on the basis of competence and integrity.',
  },
  {
    index: '02',
    title: 'Professional Development',
    status: 'Proposed Programme Feature · Subject to PMU Confirmation',
    description:
      'Structured learning opportunities spanning public administration, financial management, policy analysis, and modern workplace competencies.',
  },
  {
    index: '03',
    title: 'Mentorship and Leadership',
    status: 'Proposed Programme Feature · Subject to PMU Confirmation',
    description:
      'Guided professional mentorship pairing emerging talent with experienced civil service practitioners to foster ethical leadership.',
  },
  {
    index: '04',
    title: 'Public Service Experience',
    status: 'Proposed Programme Feature · Subject to PMU Confirmation',
    description:
      'Practical engagement within participating government institutions to connect academic training with real-world public service delivery.',
  },
];

export const PROGRAMME_OBJECTIVES = [
  {
    index: '01',
    title: 'Establish a Merit-Based Pipeline of Young Public Service Professionals',
    description:
      'Build a transparent, competitive pathway enabling talented young graduates to enter and contribute meaningfully to public institutions.',
  },
  {
    index: '02',
    title: 'Strengthen Professional and Technical Capabilities',
    description:
      'Equip young professionals with practical skills in administration, policy analysis, financial stewardship, and digital governance.',
  },
  {
    index: '03',
    title: 'Promote Leadership and Institutional Development',
    description:
      'Cultivate a cohort of ethical, forward-looking civil servants ready to take on growing responsibility within South Sudan’s public sector.',
  },
  {
    index: '04',
    title: 'Encourage Innovation and Accountability',
    description:
      'Foster a culture of continuous improvement, evidence-informed decision-making, and responsible public service stewardship.',
  },
  {
    index: '05',
    title: 'Support Long-Term Public Service Transformation',
    description:
      'Reinforce generational renewal and sustained institutional performance across coordinating and participating government bodies.',
  },
];

export const INSTITUTIONAL_ARRANGEMENTS = [
  {
    institution: 'Government of South Sudan',
    role: 'Project Ownership & Strategic Mandate',
    responsibilities:
      'Provides national ownership and strategic oversight for the BIFEPS framework under which the Young Professionals Program operates.',
  },
  {
    institution: 'Ministry of Public Service & Human Resource Development (MoPS&HRD)',
    role: 'Coordinating Institution',
    responsibilities:
      'Leads institutional coordination, policy alignment, and civil service human resource stewardship for the Young Professionals Program.',
  },
  {
    institution: 'BIFEPS Project Management Unit (PMU)',
    role: 'Operational Coordination & Administration',
    responsibilities:
      'Manages day-to-day programme implementation, stakeholder coordination, monitoring, and official programme communications.',
  },
  {
    institution: 'Participating Ministries & Institutions',
    role: 'Host Placements & Practical Exposure',
    responsibilities:
      'Provide structured workplace environments, day-to-day supervision, and operational assignments across six participating Government of South Sudan ministries.',
  },
];

export const RECRUITMENT_STAGES = [
  {
    step: '01',
    title: 'Programme Announcement',
    status: 'Completed',
    shortDesc: 'Public call for applications issued nationwide.',
    summary:
      'An official call for applications was published through Government of South Sudan and MoPS&HRD communication channels to invite qualified young graduates.',
    detail:
      'Wide institutional outreach ensured open, equitable awareness of the Young Professionals Program across South Sudan, clearly communicating how eligible candidates could participate.',
  },
  {
    step: '02',
    title: 'Application Submission',
    status: 'Completed',
    shortDesc: 'Applications submitted via email and designated stations.',
    summary:
      'Interested graduates submitted their applications, academic credentials, and supporting documentation either via the designated email address or in person at announced submission stations.',
    detail:
      'Providing both electronic submission by email and physical drop-off at designated stations expanded access across candidates while ensuring all applications were recorded consistently for review.',
  },
  {
    step: '03',
    title: 'Eligibility Screening',
    status: 'Completed',
    shortDesc: 'Applications verified against baseline criteria.',
    summary:
      'Submitted applications were screened objectively against established programme eligibility requirements to confirm completeness and core qualifications.',
    detail:
      'Transparent eligibility verification ensured that all candidates advancing to assessment met baseline academic and public-service readiness standards.',
  },
  {
    step: '04',
    title: 'Assessment and Selection',
    status: 'Completed',
    shortDesc: 'Merit-based evaluation and competitive selection.',
    summary:
      'Screened candidates underwent structured, merit-based evaluation of analytical capability, communication skills, integrity, and public service motivation.',
    detail:
      'Competitive selection prioritized competence, fairness, and equal opportunity—identifying young professionals prepared to contribute to public institutions.',
  },
  {
    step: '05',
    title: 'Placement and Induction',
    status: 'Completed',
    shortDesc: 'Civil service orientation and institutional placement.',
    summary:
      'Selected young professionals completed structured civil service induction and were placed within participating government institutions.',
    detail:
      'Induction introduced the cohort to public administration standards, professional ethics, and institutional workflows ahead of their practical ministry assignments.',
  },
];

export const DEVELOPMENT_AREAS = [
  {
    title: 'Public Administration',
    description:
      'Core principles of government operations, administrative procedures, regulatory compliance, and citizen-focused service delivery.',
  },
  {
    title: 'Financial Management',
    description:
      'Foundations of public budgeting, expenditure accountability, resource planning, and sound stewardship of public funds.',
  },
  {
    title: 'Human Resource Management',
    description:
      'Workforce planning, civil service performance standards, organizational ethics, and talent development practices.',
  },
  {
    title: 'Policy Development',
    description:
      'Policy formulation cycles, stakeholder consultation, legislative context, and drafting concise policy briefs.',
  },
  {
    title: 'Project Management',
    description:
      'Planning public initiatives, milestone tracking, coordination across teams, and results-oriented delivery.',
  },
  {
    title: 'Research and Data Analysis',
    description:
      'Gathering institutional evidence, interpreting quantitative and qualitative data, and supporting informed decision-making.',
  },
  {
    title: 'Digital Skills',
    description:
      'Practical proficiency in modern office productivity tools, digital record management, and collaborative public sector platforms.',
  },
  {
    title: 'Communication and Leadership',
    description:
      'Executive writing, inter-ministerial coordination, team leadership, and ethical decision-making in public institutions.',
  },
];

export const PARTICIPATING_MDAS = [
  {
    code: '01',
    name: 'Ministry of Public Service and Human Resource Development',
    role: 'Coordinating & Host Ministry',
    focus:
      'Leads national civil service administration, human resource policy, and public sector workforce development across South Sudan.',
  },
  {
    code: '02',
    name: 'Ministry of Finance and Planning',
    role: 'Participating Host Ministry',
    focus:
      'Oversees national fiscal management, public budgeting, macroeconomic planning, and development resource allocation.',
  },
  {
    code: '03',
    name: 'Ministry of Energy and Dams',
    role: 'Participating Host Ministry',
    focus:
      'Stewards national energy policy, power generation infrastructure, and sustainable dam development initiatives.',
  },
  {
    code: '04',
    name: 'Ministry of Water and Irrigation',
    role: 'Participating Host Ministry',
    focus:
      'Coordinates water resource management, rural and urban water supply, and agricultural irrigation planning.',
  },
  {
    code: '05',
    name: 'Ministry of Education',
    role: 'Participating Host Ministry',
    focus:
      'Advances national education policy, school administration, curriculum standards, and human capital development.',
  },
  {
    code: '06',
    name: 'Ministry of Health',
    role: 'Participating Host Ministry',
    focus:
      'Directs public health policy, healthcare service delivery systems, and national health sector coordination.',
  },
];

export const PROGRAMME_JOURNEY_STAGES = [
  {
    phase: 'Phase 01',
    title: 'Announcement and Recruitment',
    durationNote: 'Completed Stage · Merit-Based Intake',
    summary:
      'Public call for applications, candidate submissions via designated email and announced physical stations, eligibility screening, and merit-based selection.',
    deliverables: [
      'Nationwide programme announcement through Government of South Sudan channels',
      'Application intake via official email and designated submission stations',
      'Eligibility screening and merit-based assessment and selection',
    ],
  },
  {
    phase: 'Phase 02',
    title: 'Institutional Placement and Guided Practice',
    durationNote: 'Host MDA Engagement · Schedule Managed by PMU',
    summary:
      'Placement across six participating Government of South Sudan Ministries, Departments, and Agencies (MDAs) under the supervision of designated host focal officers.',
    deliverables: [
      'Assignment across the six participating host MDAs',
      'Day-to-day supervision and guidance from ministry focal officers',
      'Practical exposure to public administration workflows and operations',
    ],
  },
  {
    phase: 'Phase 03',
    title: 'Induction, Public Service Orientation and Trainings',
    durationNote: 'Capacity Building · MoPS&HRD & BIFEPS Coordination',
    summary:
      'Structured orientation on South Sudan’s civil service mandate and ethics alongside targeted professional development workshops and technical trainings.',
    deliverables: [
      'Civil service code of conduct and public service orientation',
      'Foundational workshops on public administration and workplace skills',
      'Interactive group training and peer learning sessions',
    ],
  },
];

export const NEWS_UPDATES: NewsItem[] = [
  {
    id: 'ypp-official-launch',
    title: 'Young Professionals Program Officially Launched Under BIFEPS',
    category: 'Programme Announcements',
    dateLabel: 'Confirmed Milestone',
    verificationStatus: 'Confirmed Milestone',
    summary:
      'The Young Professionals Program (YPP) has been launched as part of BIFEPS efforts to establish a merit-based pipeline of future public service talent in South Sudan.',
    body: [
      'The Young Professionals Program (YPP) marks an important milestone under the Building Institutional Foundations for an Effective Public Service (BIFEPS), a Government-owned project funded by the World Bank and coordinated by the Ministry of Public Service and Human Resource Development (MoPS&HRD).',
      'The programme is dedicated to establishing a merit-based pipeline of emerging public service talent, supporting young professionals through structured growth opportunities and meaningful engagement with South Sudan’s public institutions.',
      'Further operational details—including confirmed cohort schedules, participating ministries, and official announcements—will be published by the BIFEPS Project Management Unit as they are finalized.',
    ],
    image: IMAGES.impactLaunch,
    imageAlt: 'Official launch event of the Young Professionals Program with young South Sudanese graduates',
  },
  {
    id: 'sample-induction-framework',
    title: 'Sample Update: Preparing Induction Modules for Emerging Public Servants',
    category: 'Training Activities',
    dateLabel: 'Sample Date · Pending Confirmation',
    verificationStatus: 'Sample Content · Placeholder',
    summary:
      'Demonstration article illustrating how upcoming orientation workshops and civil service induction briefings will be communicated on the YPP portal.',
    body: [
      'Note: This article is sample demonstration content awaiting official confirmation and publication dates from the BIFEPS Project Management Unit.',
      'Future training updates in this section will document confirmed curriculum modules covering public administration ethics, policy writing, financial management, and digital workplace competencies.',
    ],
    image: IMAGES.galleryOrientation,
    imageAlt: 'Young South Sudanese professionals attending a public service orientation training session on administrative systems',
  },
  {
    id: 'sample-policy-workshop',
    title: 'Sample Update: Public Financial Management & Data Literacy Seminar',
    category: 'Professional Development Events',
    dateLabel: 'Sample Date · Pending Confirmation',
    verificationStatus: 'Sample Content · Placeholder',
    summary:
      'Demonstration article showcasing how technical training workshops and professional development events will be featured for stakeholders.',
    body: [
      'Note: This article is sample demonstration content created for prototype navigation and layout review.',
      'When connected to the programme’s content management workflow, this space will publish verified event summaries, workshop agendas, and training highlights.',
    ],
  },
  {
    id: 'sample-cohort-contribution',
    title: 'Sample Update: Spotlight on Young Professionals Supporting Policy Research',
    category: 'Participant Achievements',
    dateLabel: 'Sample Date · Pending Confirmation',
    verificationStatus: 'Sample Content · Placeholder',
    summary:
      'Demonstration placeholder illustrating future profiles of YPP participants and their verified contributions to host public institutions.',
    body: [
      'Note: No participant names or unverified institutional outcomes are presented here. Authentic participant achievements will be added following formal PMU clearance.',
      'This template demonstrates how verified graduate experiences and institutional contributions will be shared with citizens, development partners, and prospective applicants.',
    ],
  },
];

export const RESULTS_METRICS = [
  {
    label: 'Total Young Professionals Recruited',
    value: '42',
    note: 'Young Professionals recruited across six participating MDAs',
  },
  {
    label: 'Number of Participating Ministries',
    value: '6',
    note: 'Confirmed participating MDAs across the Government of South Sudan',
  },
  {
    label: 'Number of Training Sessions Conducted',
    value: 'Varies by MDA',
    note: 'Number of training sessions conducted varies with each participating MDA',
  },
];

export const PARTICIPANT_STORY_PLACEHOLDERS = [
  {
    id: 'story-placeholder-1',
    profileType: 'Participant Profile · Placeholder',
    focusArea: 'Public Policy & Administration',
    quote:
      'Participant profile and firsthand reflections on civil service induction and institutional learning will be published here once approved by the BIFEPS PMU.',
    attribution: 'YPP Cohort Member (Profile Pending Confirmation)',
  },
  {
    id: 'story-placeholder-2',
    profileType: 'Training Experience · Placeholder',
    focusArea: 'Public Financial Management & Analysis',
    quote:
      'Authentic reflections on technical workshops, mentorship guidance, and practical analytical tools will appear in this space following cohort reviews.',
    attribution: 'YPP Cohort Member (Profile Pending Confirmation)',
  },
  {
    id: 'story-placeholder-3',
    profileType: 'Institutional Contribution · Placeholder',
    focusArea: 'Digital Skills & Administrative Coordination',
    quote:
      'Verified stories highlighting how young professionals support day-to-day ministerial workflows and service delivery will be added as official documentation becomes available.',
    attribution: 'YPP Cohort Member (Profile Pending Confirmation)',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-launch',
    title: 'Programme Launch Milestone',
    category: 'Programme Launch',
    caption: 'Official launch and cohort gathering celebrating the establishment of the Young Professionals Program under BIFEPS.',
    statusNote: 'Programme Event Photography',
    image: IMAGES.impactLaunch,
    alt: 'Young South Sudanese professionals gathered in a conference hall for the Young Professionals Program',
  },
  {
    id: 'gal-orientation',
    title: 'Induction & Orientation Training Session',
    category: 'Orientation',
    caption: 'Young South Sudanese professionals participating in a public service induction and administrative systems training session.',
    statusNote: 'Programme Orientation Photography',
    image: IMAGES.galleryOrientation,
    alt: 'Young South Sudanese professionals attending a public service orientation training session on administrative systems',
  },
  {
    id: 'gal-workshop',
    title: 'Interactive Group Training & Mentorship Workshop',
    category: 'Professional Development Workshops',
    caption: 'Young South Sudanese professionals participating in a facilitated group discussion and note-taking workshop.',
    statusNote: 'Programme Workshop Photography',
    image: IMAGES.aboutLeadership,
    alt: 'Young South Sudanese professionals participating in an interactive group training workshop',
  },
];

export const EVENTS_CALENDAR: EventItem[] = [
  {
    id: 'evt-launch',
    title: 'Young Professionals Program (YPP) Official Launch',
    dateLabel: 'Confirmed Milestone',
    location: 'Juba, South Sudan',
    category: 'Milestone',
    statusNote: 'Confirmed under BIFEPS & MoPS&HRD',
    description:
      'Formal launch of the Young Professionals Program under BIFEPS to advance merit-based public service talent development.',
  },
  {
    id: 'evt-orientation',
    title: 'Cohort Orientation & Civil Service Ethics Seminar',
    dateLabel: 'Date To Be Confirmed',
    location: 'MoPS&HRD Training Venue (TBC)',
    category: 'Orientation',
    statusNote: 'Sample Calendar Entry · Pending PMU Schedule',
    description:
      'Planned orientation session introducing incoming fellows to civil service standards, institutional mandates, and programme expectations.',
  },
  {
    id: 'evt-pfm-workshop',
    title: 'Public Administration & Financial Stewardship Workshop',
    dateLabel: 'Date To Be Confirmed',
    location: 'Juba, South Sudan (TBC)',
    category: 'Training',
    statusNote: 'Sample Calendar Entry · Pending PMU Schedule',
    description:
      'Proposed core skills workshop focusing on public budgeting principles, administrative accountability, and project coordination.',
  },
  {
    id: 'evt-mentorship-forum',
    title: 'Leadership & Institutional Mentorship Dialogue',
    dateLabel: 'Date To Be Confirmed',
    location: 'Participating Ministries (TBC)',
    category: 'Institutional Engagement',
    statusNote: 'Sample Calendar Entry · Pending PMU Schedule',
    description:
      'Structured roundtable connecting young professionals with experienced public sector directors and technical specialists.',
  },
];

export const DOCUMENT_CATEGORIES: DocumentCategory[] = [
  'Programme Information',
  'Training and Development Materials',
  'Programme Reports',
  'Newsletters and Publications',
  'Official Announcements',
];

export const DOCUMENTS_LIBRARY: DocumentItem[] = [
  {
    id: 'doc-overview-brief',
    refCode: 'YPP-INFO-01',
    title: 'Young Professionals Program (YPP) Overview Brief',
    category: 'Programme Information',
    publicationDate: 'Placeholder · Pending Official Release',
    statusNote: 'Document Placeholder',
    description:
      'Introductory programme summary outlining YPP’s alignment under BIFEPS, Government of South Sudan ownership, MoPS&HRD coordination, and World Bank partnership.',
    previewSummary: [
      'Document Status: Placeholder brief prepared for prototype demonstration.',
      'Scope: Summarizes confirmed institutional ownership (Government of South Sudan), coordinating authority (MoPS&HRD), and parent project context (BIFEPS).',
      'Note: Official approved programme handbooks and guidelines will replace this placeholder once cleared by the BIFEPS Project Management Unit.',
    ],
  },
  {
    id: 'doc-launch-notice',
    refCode: 'YPP-ANN-01',
    title: 'Official Announcement: Launch of the Young Professionals Program',
    category: 'Official Announcements',
    publicationDate: 'Confirmed Milestone · Date Ref Pending',
    statusNote: 'Milestone Notice Placeholder',
    description:
      'Official communiqué recording the launch of the Young Professionals Program as part of BIFEPS efforts to establish a merit-based public service talent pipeline.',
    previewSummary: [
      'Confirmed Milestone: The Young Professionals Program has been launched under BIFEPS.',
      'Institutional Note: Official signed press release PDF will be uploaded here by MoPS&HRD and the BIFEPS PMU.',
    ],
  },
  {
    id: 'doc-curriculum-outline',
    refCode: 'YPP-TRN-01',
    title: 'Proposed Professional Development & Core Competency Syllabus',
    category: 'Training and Development Materials',
    publicationDate: 'Placeholder · Subject to Confirmation',
    statusNote: 'Document Placeholder',
    description:
      'Draft thematic syllabus covering public administration, financial management, policy development, digital skills, and leadership ethics.',
    previewSummary: [
      'Document Status: Proposed training outline awaiting formal PMU validation.',
      'Modules Included: Public Administration, Financial Management, Human Resource Management, Policy Development, Project Management, Research & Data Analysis, Digital Skills, and Communication & Leadership.',
    ],
  },
  {
    id: 'doc-progress-report',
    refCode: 'YPP-RPT-01',
    title: 'YPP Periodic Progress & Monitoring Report Template',
    category: 'Programme Reports',
    publicationDate: 'Data To Be Updated',
    statusNote: 'Document Placeholder',
    description:
      'Structured reporting placeholder reserved for future verified statistics on recruitment, ministry placements, and training delivery.',
    previewSummary: [
      'Document Status: Placeholder template — no fabricated metrics included.',
      'Reporting Areas: Cohort intake statistics, participating ministries, training session logs, and institutional feedback.',
    ],
  },
  {
    id: 'doc-newsletter-01',
    refCode: 'YPP-PUB-01',
    title: 'YPP Quarterly Bulletin – Inaugural Edition (Template)',
    category: 'Newsletters and Publications',
    publicationDate: 'Placeholder · Pending Publication',
    statusNote: 'Document Placeholder',
    description:
      'Inaugural newsletter placeholder highlighting programme launch milestones, upcoming training priorities, and MoPS&HRD stakeholder messages.',
    previewSummary: [
      'Document Status: Editorial publication template awaiting official BIFEPS PMU content approval.',
      'Purpose: To share verified programme stories, event recaps, and capacity-building insights with the public.',
    ],
  },
  {
    id: 'doc-recruitment-guide',
    refCode: 'YPP-INFO-02',
    title: 'Proposed Merit-Based Recruitment & Selection Framework',
    category: 'Programme Information',
    publicationDate: 'Placeholder · Subject to Confirmation',
    statusNote: 'Document Placeholder',
    description:
      'Reference guide outlining proposed application, screening, assessment, and induction principles prior to official call announcements.',
    previewSummary: [
      'Document Status: Proposed arrangement — not an active call for applications.',
      'Advisory: Prospective applicants should await official recruitment notices issued directly by MoPS&HRD and the BIFEPS PMU.',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-what-is-ypp',
    question: 'What is the Young Professionals Program (YPP)?',
    answer:
      'The Young Professionals Program (YPP) is a Government of South Sudan initiative designed to establish a merit-based pipeline of future public service talent. It aims to support young professionals through structured opportunities for professional growth, skills development, and meaningful contributions to public institutions.',
    confirmationNote: 'Confirmed institutional mandate; operational specifics pending PMU confirmation.',
  },
  {
    id: 'faq-relationship-bifeps',
    question: 'What is the relationship between YPP and BIFEPS?',
    answer:
      'YPP is implemented under the Building Institutional Foundations for an Effective Public Service (BIFEPS), a Government-owned project funded by the World Bank. BIFEPS serves as the parent project under which the Young Professionals Program operates. While YPP operates within the BIFEPS framework, BIFEPS’s overall project funding is not dedicated exclusively to YPP.',
    confirmationNote: 'Confirmed parent-project governance structure.',
  },
  {
    id: 'faq-coordinating-institution',
    question: 'Which government institution coordinates the programme?',
    answer:
      'The programme is owned by the Government of South Sudan and coordinated by the Ministry of Public Service and Human Resource Development (MoPS&HRD), working in collaboration with the BIFEPS Project Management Unit (PMU).',
    confirmationNote: 'Confirmed institutional arrangement.',
  },
  {
    id: 'faq-development-opportunities',
    question: 'What professional development opportunities are available?',
    answer:
      'Proposed programme arrangements focus on core competencies including public administration, financial management, human resource management, policy development, project management, research and data analysis, digital skills, and communication and leadership, alongside mentorship and practical institutional exposure. Final curriculum details and schedules are subject to official confirmation from the BIFEPS PMU.',
    confirmationNote: 'Proposed developmental areas; final syllabus subject to PMU confirmation.',
  },
  {
    id: 'faq-participating-institutions',
    question: 'Which institutions participate?',
    answer:
      'The six participating Government of South Sudan Ministries, Departments, and Agencies (MDAs) are the Ministry of Public Service and Human Resource Development, Ministry of Finance and Planning, Ministry of Energy and Dams, Ministry of Water and Irrigation, Ministry of Education, and Ministry of Health.',
    confirmationNote: 'Confirmed participating MDAs.',
  },
];
