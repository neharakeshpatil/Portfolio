export const profile = {
  name: 'Neha Patil',
  tagline: 'Where curiosity turns into creations.',
  about: 'Information Technology student at DJSCE, Mumbai, who builds mobile, desktop and AI projects and enjoys designing visuals.',
  email: 'neharpatil.25@gmail.com',
  github: 'https://github.com/neharakeshpatil',
  resumeUrl: '', // put resume.pdf in /public, then set '/resume.pdf'
}
const gh = profile.github
export const projects = [
  { slug: 'kindkonnect', name: 'KindKonnect', status: 'Academic project, not deployed', stack: 'Flutter, Dart, Firebase Authentication, Cloud Firestore', repo: `${gh}/KindKonnect`,
    summary: 'A mobile app connecting NGOs and individuals for donations and volunteering.',
    details: 'Individuals search NGOs and events, request donations, apply to volunteer and track requests. NGOs publish events with custom forms and accept or reject requests.' },
  { slug: 'krishirakshak', name: 'KrishiRakshak', status: 'In development', stack: 'Python, machine learning, explainable AI', repo: '',
    summary: 'Identifies diseases in cows and buffaloes from images and explains its predictions.',
    details: 'Built to support veterinary decision-making.' },
  { slug: 'cinemagic', name: 'Cinemagic', status: 'Working desktop app', stack: 'Python, Tkinter, SQLite', repo: `${gh}/Movie-Ticket-Booking-System`,
    summary: 'A movie ticket booking app with seat maps and an admin panel.',
    details: 'Tiered pricing, hashed passwords, protection against double booking, and a revenue dashboard for managing movies, shows and bookings.' },
  { slug: 'flappy-bird', name: 'Flappy Bird', status: 'Completed', stack: 'Unity, C#', repo: `${gh}/Flappy-bird-Game-`,
    summary: 'A 2D game built in Unity.', details: 'Player movement, obstacle generation, collision detection and scoring.' },
]
export const education = [
  ['B.Tech in Information Technology, DJSCE, Mumbai', '2025 to present, CGPA 9.12'],
  ['Diploma in Information Technology, SBMP, Mumbai', '2022 to 2025, 95.2%'],
  ['Class 10 (SSC), Mahila Samiti English High School', '2022, 88.6%'],
]
export const experience = [
  ['Web Development Intern, DCyber TechLab', 'May to June 2024. Frontend UI work with HTML, CSS and JavaScript. The site was not launched and has known bugs.'],
  ['Creative Co-Committee Member, CSI DJSCE', '2025 to 2026. Posters, social media creatives and branding with Canva and Figma.'],
]
export const skills = [
  ['Programming and web', 'Python, Dart, Java, C++, HTML, CSS, JavaScript, PHP, React, Node.js, REST APIs'],
  ['Mobile and databases', 'Flutter, Firebase, Firestore, MySQL, Oracle, MongoDB, Supabase, PostgreSQL'],
  ['Data and ML', 'Power BI, Pandas, Scikit-learn, Jupyter, Computer Vision, AutoML'],
  ['AI and workflow', 'Langflow, TensorFlow/Keras, Explainable AI, Git, GitHub'],
  ['Design and tools', 'Figma, Canva, Unity, AutoCAD, Docker'],
]
export const achievements = [
  '1st Runner-Up, HackOps Hackathon (DJS NSDS)', 'Ranked 3rd in Class 10 at Mahila Samiti English High School',
  '2025: 20 Google Skills Badges', '2026: CCNA Introduction to Networks, Cisco Networking Academy',
  '2026: Data Processing and Optimization with Generative AI, Microsoft (Coursera)', '2026: Data Science Job Simulation, Forage',
]
