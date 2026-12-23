export const profile = {
  name: 'Youness Lamnaouar',
  role: 'Full-Stack Developer',
  email: 'youneslam123@gmail.com',
  github: 'https://github.com/YounessLamnaouar',
  linkedin: 'https://www.linkedin.com/in/youness-lamnaouar-939a79353/',
  cv: '/CV_YounessLAMNAOUAR.pdf',
}

export const projects = [
  {
    name: 'MoroCare', category: 'Healthcare', year: 2025, image: 'moroCare',
    alt: 'MoroCare medical appointment website',
    stack: ['React', 'Laravel', 'MySQL', 'Tailwind CSS', 'shadcn/ui'],
    intro: 'Booking a doctor’s visit in Morocco, from search to consultation.',
    detail: 'Patients can book appointments, chat with doctors and ask an AI assistant where to start. I built separate dashboards so patients can follow their care, doctors can manage consultations, and administrators can manage access.',
    site: 'https://moro-care-frontend.vercel.app/',
    code: profile.github + '/MoroCare_Frontend',
  },
  {
    name: 'WareTrack', category: 'Inventory management', year: 2026, image: 'wareTrack',
    alt: 'WareTrack warehouse management interface',
    stack: ['React', 'Laravel', 'MySQL', 'Sanctum', 'Tailwind CSS'],
    intro: 'Tracking stock as it moves between warehouses.',
    detail: 'Warehouse teams need to know what moved, where it went and who handled it. WareTrack records transfers, flags low stock and exports reports to Excel. Each agent, manager and administrator sees the actions available to their role.',
    site: 'https://stock-management-frontend-psi.vercel.app/',
    code: profile.github + '/stock-management-frontend',
  },
  {
    name: 'Fashion Store', category: 'E-commerce', year: 2026, image: 'FashionStore',
    alt: 'Fashion Store clothing storefront',
    stack: ['React', 'Tailwind CSS', 'AOS', 'Lucide'],
    intro: 'A fashion storefront for browsing collections and saving favorites.',
    detail: 'Shoppers can browse product carousels, narrow the collection by category and keep a wishlist. I used reusable React components to keep product browsing consistent across screen sizes.',
    site: 'https://saas-ecom-psi.vercel.app/',
  },
  {
    name: 'Wanderlust World', category: 'Travel', year: 2024, image: 'WanderlustWorld',
    alt: 'Wanderlust World travel website',
    stack: ['HTML', 'CSS', 'JavaScript'],
    intro: 'A photo-led guide to destinations and personalized trips.',
    detail: 'Visitors can explore destinations through photography, learn how the team plans trips and register their interest. I built the layout and interactions with HTML, CSS and JavaScript.',
    site: 'https://wanderlust-world-full-stack.vercel.app/',
  },
]

export const resume = {
  Experience: [
    ['2025', 'Software development intern', 'ADII · Moroccan Customs Administration', 'Maintained and monitored internal applications alongside the development team.'],
  ],
  Education: [
    ['2026', 'Bachelor’s in Computer Engineering', 'École Hightech · Rabat'],
    ['2025', 'Specialized Technician Diploma in Full-Stack Development', 'ISTAG Yaacoub El Mansour · Rabat', 'Highest honors · 17.94/20'],
    ['2023', 'Scientific Baccalaureate in Physical Sciences', 'Lycée El Mehdi El Manjra'],
  ],
  Certifications: [
    ['2025', 'Entrepreneurial Innovation Program (PIE)', 'ISTAG'],
    ['2024', 'JavaScript Essentials 1', 'Cisco Networking Academy'],
    ['2024', 'Computer Hardware Basics', 'Cisco Networking Academy'],
    ['2024', 'Introduction to Cybersecurity', 'Cisco Networking Academy'],
  ],
}
