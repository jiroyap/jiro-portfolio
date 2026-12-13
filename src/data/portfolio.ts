export const personalInfo = {
  name: 'Jiro Yap',
  role: 'Computer Science Student',
  university: 'Adamson University',
  location: 'Imus, Cavite, Philippines',
  year: 'Fourth Year',
  status: 'Open to Internship Opportunities',
  email: 'mjjiroyap@gmail.com',
  phone: '+639453724162',
  linkedin: 'https://www.linkedin.com/in/jiro-yap-4a1244394/',
  github: 'https://github.com/jiroyap',
  about: `I'm Jiro Yap, a fourth-year Computer Science student at Adamson University. I enjoy exploring how technology can solve everyday problems and improve existing processes.

Throughout my academic journey, I've worked on projects involving system development, database management, cybersecurity, and machine learning. I'm also interested in project management, IT operations, and quality assurance.

Outside academics, I enjoy going to the gym and reading books. These activities help me develop discipline, curiosity, and an open-minded approach to learning.`,
  careerInterest: 'IT, Systems Development, Cybersecurity, QA, and Project Management',
}

export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  longDescription: string
  problem: string
  features: string[]
  tech: string[]
  role: string
  github?: string
  demo?: string
  images: string[]
  category: string
}

export const projects: Project[] = [
  {
    id: 'lt-ccrms',
    title: 'Lupong Tagapamayapa: Criminal and Civil Cases Records Management System',
    subtitle: 'Academic Service Learning · Information Management',
    description: 'A web-based case records management system for Barangay Molino III that centralizes criminal and civil case records, settlement tracking, reporting, and secure role-based access.',
    longDescription: 'LT CCRMS was developed as an Academic Service Learning project for Information Management in the BSCS program at Adamson University during the 2nd Semester of S.Y. 2024–2025, in cooperation with Barangay Molino III, Bacoor, Cavite. It supports Katarungang Pambarangay and Lupong Tagapamayapa case record management through a local desktop/XAMPP deployment at the barangay’s Hall of Justice.',
    problem: 'Barangay Molino III relied on hard copies, logbooks, Excel files, and a basic database. These fragmented processes slowed record retrieval and verification, created unstructured storage vulnerable to errors and inconsistencies, and increased security risks for sensitive case records.',
    features: [
      'Role-based authentication and account management for Super Admin, Lupon, and Official users, including password reset and account deactivation',
      'Validated case creation with complainant/respondent tracking and file attachments',
      'Search and filtering across criminal and civil cases, with reason-based archiving and restoration',
      'Dashboard analytics, case reports, filing trends, date/nature filters, and password-protected Excel export',
      'Configurable system logs plus database backup and restore for operational accountability',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'XAMPP'],
    role: 'Backend development with PHP and MySQL/SQL, relational schema design, query optimization, session and input security, and collaboration with the team and barangay officials from requirements gathering through deployment.',
    images: ['/projects/lt-ccrms.jpg'],
    category: 'System Development',
  },
  {
    id: 'thesis-project',
    title: 'Comparative Analysis of EfficientNet-B0 and MobileNetV3-Large Using Log-Mel Spectrogram Features for Fire Alarm and Siren Sound Classification in Assistive Systems for Hearing-Impaired Users',
    subtitle: 'BS Computer Science Undergraduate Thesis · Assistive Systems',
    description: 'A comparative study of lightweight CNNs using Log-Mel spectrograms to classify Fire Alarm, Siren, and Background Noise for hearing-impaired users.',
    longDescription: 'This BS in Computer Science undergraduate thesis at Adamson University evaluates EfficientNet-B0 and MobileNetV3-Large for emergency sound classification in assistive alert systems for deaf and hard-of-hearing users. The models were trained on Log-Mel spectrogram representations from 3,361 original samples, expanded to 3,772 total samples through augmentation of training Fire Alarm data, then split 70/15/15 into 2,762 training, 504 validation, and 506 test samples. Labels were verified by a BFP officer. The resulting TensorFlow Lite models were integrated into an Android prototype supporting visual and haptic alerts and smartwatch notifications.',
    problem: 'Conventional fire alarms and sirens rely on sound, creating accessibility and public safety risks for deaf and hard-of-hearing individuals. The study addresses the need for an emergency-focused mobile model that balances detection sensitivity and missed sounds against false alarms, inference latency, and model size.',
    features: [
      'Audio pipeline: 16 kHz mono normalization, STFT with 1,024 FFT and 512 hop length, 128 Mel bins from 50–8,000 Hz, decibel scaling, and 224×224×3 magma-colormap images',
      'Controlled EfficientNet-B0 and MobileNetV3-Large training with shared hyperparameters, class weights, callbacks, and evaluation workflows',
      'Benchmark evaluation across accuracy, precision, recall, F1-score, training/inference time, confusion matrices, missed emergencies, and false alarms',
      'MobileNetV3-Large: 95.06% accuracy, 8 false alarms, 11.11s test inference, and an 11.92 MB TFLite model',
      'EfficientNet-B0: 94.66% accuracy, higher emergency recall, and 7 missed emergency sounds versus 13 out of 212 for MobileNetV3-Large',
      'TensorFlow Lite export and Android prototype simulation with real-time visual, haptic, and smartwatch alert notifications',
    ],
    tech: ['Python', 'TensorFlow', 'Keras', 'TensorFlow Lite', 'Librosa', 'NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn', 'Google Colab', 'Android Studio'],
    role: 'Researcher and developer contributing to model training, comparative evaluation, and mobile deployment and experimental workflows.',
    images: ['/projects/fire-alarm-thesis.jpg'],
    category: 'Research',
  },
  {
    id: 'checkncare',
    title: 'CheckNCare: An Automated Chicken Poultry Early Disease Detection Mobile Application',
    subtitle: 'BSCS Data Science Capstone · Project Management Deliverable',
    description: 'An offline Android application that uses on-device AI to detect early poultry disease signals through chicken vocalization analysis and fecal image classification.',
    longDescription: 'CheckNCare was developed at Adamson University and submitted in July 2026 as a BS in Computer Science Data Science track capstone and Project Management deliverable. Built by a four-member team with external and veterinary input, the application supports small- to medium-scale backyard and commercial poultry farmers through offline TensorFlow Lite detection, local health history, and bilingual guidance in English and Tagalog.',
    problem: 'Poultry farmers often depend on manual observation, veterinary consultations, or laboratory diagnostics that may be slow, costly, or unavailable until visible symptoms and flock spread occur. CheckNCare provides accessible early screening and structured health tracking without requiring an internet connection.',
    features: [
      'Chicken vocalization analysis with five-second audio validation, spectrogram/Log-Mel processing, and Normal versus Sick classification',
      'Fecal image detection through camera or gallery input across Normal, Newcastle Disease, Salmonella Infection, and Coccidiosis classes',
      'Bilingual English/Tagalog diagnostic guidance covering condition details, clinical signs, treatment, prevention, and management actions',
      'Offline timestamped prediction history with search, single-delete, and clear-all controls using local storage',
      'Accessibility controls including Light/Dark Mode, adjustable font sizes from S to XL with slider support, and instant language switching',
      'Validated through unit, integration, UAT, and beta testing: 180 executions, 100% pass rate, 0 logged defects, and a 5.00/5.00 mean UAT rating across ISO/IEC 25010 dimensions',
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'XML', 'MVVM', 'Android Studio', 'TensorFlow Lite', 'MobileNetV3', 'SQLite / Room', 'DataStore', 'Coroutines', 'CameraX', 'MediaRecorder'],
    role: 'Team Leader who guided Agile sprints, milestone tracking, task coordination, and deliverable alignment from planning through final submission. Contributed to dataset preparation, MobileNetV3/TensorFlow Lite inference validation, local database and history implementation, and functional/QA testing.',
    images: [],
    category: 'Mobile AI / Data Science',
  },
]

export const skillCategories = [
  {
    title: 'Programming & Web Development',
    icon: 'code',
    skills: ['HTML', 'CSS', 'JavaScript', 'PHP'],
  },
  {
    title: 'Database & Tools',
    icon: 'database',
    skills: ['MySQL', 'XAMPP', 'Microsoft Excel', 'Power BI', 'RapidMiner', 'TensorFlow'],
  },
  {
    title: 'Cybersecurity & IT',
    icon: 'shield',
    skills: [
      'Cybersecurity Fundamentals',
      'IT Risk Assessment',
      'Risk Management',
      'System Administration Fundamentals',
    ],
  },
  {
    title: 'Project Management',
    icon: 'clipboard',
    skills: [
      'Business Analysis',
      'Project Planning',
      'Project Execution and Control',
      'Project Scope Management',
    ],
  },
]

export const certifications = [
  {
    title: 'Business Analysis and CAPM Exam Preparation',
    issuer: 'Packt',
    date: 'July 2026',
    credentialUrl: '#',
  },
  {
    title: 'Cybersecurity Foundations for Risk Management',
    issuer: 'Kennesaw State University',
    date: 'July 2026',
    credentialUrl: '#',
  },
  {
    title: 'IT Risk Assessment Practices',
    issuer: 'Packt',
    date: 'July 2026',
    credentialUrl: '#',
  },
  {
    title: 'Managing IT Project Scope, Schedule, and Resources',
    issuer: 'Packt',
    date: 'July 2026',
    credentialUrl: '#',
  },
  {
    title: 'Foundations of IT Project Management',
    issuer: 'Packt',
    date: 'July 2026',
    credentialUrl: '#',
  },
  {
    title: 'Project Execution and Control',
    issuer: 'Johns Hopkins University',
    date: 'July 2026',
    credentialUrl: '#',
  },
  {
    title: 'Project Initiation and Planning',
    issuer: 'University of Illinois Urbana-Champaign',
    date: 'July 2026',
    credentialUrl: '#',
  },
  {
    title: 'Project Management Methodologies',
    issuer: 'Packt',
    date: 'July 2026',
    credentialUrl: '#',
  },
  {
    title: 'Performance Monitoring for Application Developers',
    issuer: 'Coursera',
    date: 'July 2026',
    credentialUrl: '#',
  },
]
