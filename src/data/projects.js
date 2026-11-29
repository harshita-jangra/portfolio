export const projects = [
  {
    id: 'labvault',
    title: 'LabVault',
    status: 'Completed',
    summary: 'Lab equipment issue-return tracking for institutional labs.',
    // Note: Other README items (overdue detection, RBAC, inspection workflow) are pending verification and excluded.
    features: ['Login roles', 'Add/edit assets', 'Search'],
    stack: ['Node.js', 'Express', 'MongoDB (Mongoose)', 'EJS'],
    liveUrl: 'https://assignment-2-lyart-one.vercel.app/auth/login',
    repoUrl: 'https://github.com/harshita-jangra/assignment-2',
    note: 'College assignment, built solo with some AI help.',
  },
  {
    id: 'helpdesk',
    title: 'Helpdesk',
    status: 'Core MVP (~40% of assignment scope)',
    summary: 'Complaint and helpdesk management system built on the MERN stack.',
    features: [
      'Customer/admin registration and login',
      'JWT auth and protected routes',
      'Ticket creation with readable IDs (e.g. TKT-1001)',
      '"My Tickets" dashboard with status filters',
      'Ticket detail page',
      'Reusable TicketForm',
      'Customer can edit or delete a ticket only while it is Open',
    ],
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    liveUrl: 'https://assignment6-amber.vercel.app/login',
    repoUrl: 'https://github.com/harshita-jangra/assignment6',
    note: null,
  },
  {
    id: 'mocktail-menu',
    title: 'Mocktail Menu',
    status: 'Completed',
    summary:
      'Web app with home, about, menu, recipe, wishlist, and add-to-cart (add/remove wishlist).',
    features: ['Home, about, menu, and recipe pages', 'Wishlist (add/remove)', 'Add-to-cart'],
    // PENDING: tech stack not yet confirmed
    stack: null,
    liveUrl: 'https://assignment4-dusky-beta.vercel.app/',
    repoUrl: 'https://github.com/harshita-jangra/assignment4',
    note: null,
  },
  {
    id: 'carebuddy',
    title: 'CareBuddy',
    status: 'Hackathon prototype',
    summary:
      'Android app for elderly people with location sharing, reminders, and emergency call to a contact.',
    features: ['Location sharing', 'Reminders', 'Emergency call to a contact'],
    stack: ['Android'],
    // PENDING: no links yet
    liveUrl: null,
    // PENDING: no links yet
    repoUrl: null,
    note: 'Built in a team of 3 at a 24-hour college hackathon with AI assistance. My part: location sharing.',
  },
  {
    id: 'ai-viva-examiner',
    title: 'AI Viva Examiner',
    status: 'In progress, idea stage',
    summary: 'An AI that conducts viva exams to solve a real problem in college.',
    features: [],
    // PENDING: tech stack not finalized yet (idea stage)
    stack: null,
    liveUrl: null,
    repoUrl: null,
    note: null,
  },
]
