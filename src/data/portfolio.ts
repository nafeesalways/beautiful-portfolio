/** Owner-supplied portfolio content: real projects, services, articles and contact details. */

export interface Project {
  name: string;
  image: string;
  category: string;
  description: string;
  tags: string[];
  features: string[];
  challenges: string;
  futurePlans: string;
  liveLink: string;
  githubLink: string;
  serverGithubLink?: string;
}

export const projects: Project[] = [
  {
    name: 'TicketHub',
    image: 'https://images.unsplash.com/photo-1538905386057-4a5a580c45a6?w=900&auto=format&fit=crop&q=70',
    category: 'Full Stack',
    description: 'A modern online ticket booking platform to browse, book, and manage tickets for movies, concerts, workshops, and community events, with real-time seat selection, secure payments, and e-tickets with QR codes.',
    tags: ['Next.js', 'NextAuth', 'MongoDB', 'SSLCommerz'],
    features: ['Real-time seat selection', 'Secure payment integration', 'QR code ticket generation', 'Role-based dashboards'],
    challenges: 'Implementing real-time seat selection without booking conflicts, and maintaining smooth performance during high traffic were major challenges. Role-based access control and seamless synchronization between user, organizer, and admin dashboards also required careful architectural planning.',
    futurePlans: 'Introduce AI-powered event recommendations, push notifications for real-time updates, a mobile PWA version, and multi-language support with international payment gateways.',
    liveLink: 'https://ticket-hub-online-ticket-booking-sy.vercel.app',
    githubLink: 'https://github.com/anik804/TicketHub-Online-Ticket-Booking-System',
  },
  {
    name: 'GardenHub',
    image: 'https://plus.unsplash.com/premium_photo-1678382342670-0856fac9c2f8?w=900&auto=format&fit=crop&q=70',
    category: 'Full Stack',
    description: 'A social gardening app where users can share tips, explore gardeners, and manage garden content.',
    tags: ['React', 'Tailwind CSS', 'Firebase', 'MongoDB'],
    features: ['Social networking for gardeners', 'Image upload with Firebase', 'Real-time content updates', 'Community features'],
    challenges: 'Implementing secure image uploads with Firebase Storage and managing real-time database updates efficiently.',
    futurePlans: 'Add AI-powered plant disease detection and community event scheduling features.',
    liveLink: 'https://garden-life1.netlify.app',
    githubLink: 'https://github.com/nafeesalways/gardening-client',
    serverGithubLink: 'https://github.com/nafeesalways/gardening-server',
  },
  {
    name: 'FreshKeep',
    image: 'https://plus.unsplash.com/premium_photo-1763979838604-a5917ffbae1f?w=900&auto=format&fit=crop&q=70',
    category: 'Full Stack',
    description: 'A smart inventory system to track food items, manage storage, and receive expiry alerts.',
    tags: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Firebase'],
    features: ['Food inventory tracking', 'Expiry notifications', 'Storage management', 'Analytics dashboard'],
    challenges: 'Building a reliable notification system for expiry alerts and optimizing database queries for large inventories.',
    futurePlans: 'Integrate barcode scanning for faster item entry and expand to a mobile app version.',
    liveLink: 'https://freshkeep-test1.netlify.app',
    githubLink: 'https://github.com/nafeesalways/food-tracker-client',
  },
  {
    name: 'Champion',
    image: 'https://images.unsplash.com/photo-1551543801-fb7bdeb9fc4a?w=900&auto=format&fit=crop&q=70',
    category: 'Full Stack',
    description: 'A club operations app featuring court booking, membership, approvals, announcements, and payments.',
    tags: ['React', 'Express', 'MongoDB', 'Firebase Auth', 'Stripe'],
    features: ['Court booking system', 'Membership management', 'Payment processing', 'Admin dashboard'],
    challenges: 'Managing role-based access control for admins and members while keeping the UI intuitive.',
    futurePlans: 'Add real-time match scheduling, performance analytics, and a mobile-friendly booking system.',
    liveLink: 'https://champion-club1.netlify.app',
    githubLink: 'https://github.com/nafeesalways/sports-club-client',
  },
];

export const services = [
  { title: 'Frontend Development', file: 'frontend.tsx', description: 'Crafting modern, responsive interfaces using React, Next.js, and Tailwind CSS to ensure seamless user interaction and pixel-perfect designs.', features: ['React & Next.js', 'Responsive Design', 'Performance Optimized'] },
  { title: 'Backend Development', file: 'backend.js', description: 'Building scalable and secure backend systems with Node.js, Express, and MongoDB to power robust web applications with RESTful APIs.', features: ['Node.js & Express', 'MongoDB', 'API Development'] },
  { title: 'Mobile-First Design', file: 'responsive.css', description: 'Designing intuitive layouts that prioritize mobile responsiveness, ensuring a consistent experience across all devices and screen sizes.', features: ['Responsive Layouts', 'Cross-Browser', 'Accessibility'] },
  { title: 'UI/UX Optimization', file: 'experience.fig', description: 'Enhancing usability and aesthetics through thoughtful design choices, user research, and data-driven improvements for better engagement.', features: ['User Research', 'Prototyping', 'A/B Testing'] },
] as const;

export interface Post {
  title: string;
  excerpt: string;
  image: string;
  category: string;
  tags: string[];
  sections: { heading: string; text: string }[];
}

const photo = (id: string) => `https://images.unsplash.com/${id}?w=900&auto=format&fit=crop&q=70`;

export const posts: Post[] = [
  { title: 'Building Scalable MERN Stack Applications', category: 'Full Stack', image: photo('photo-1633356122544-f134324a6cee'), tags: ['MERN', 'Architecture', 'Best Practices'],
    excerpt: 'Learn the best practices and architectural patterns for building production-ready MERN stack applications that scale efficiently.',
    sections: [
      { heading: 'Introduction', text: "Building scalable MERN stack applications requires careful planning and implementation of best practices. In this guide, we'll explore key architectural patterns and techniques." },
      { heading: 'Database Design', text: 'Proper MongoDB schema design is crucial for scalability. Use indexing strategically and consider data normalization vs. denormalization based on your access patterns.' },
      { heading: 'API Structure', text: 'Implement RESTful principles, use proper HTTP methods, and structure your Express routes hierarchically. Consider implementing GraphQL for complex data requirements.' },
      { heading: 'Frontend Optimization', text: 'Use React.memo, lazy loading, and code splitting to optimize your React application. Implement proper state management with Context API or Redux.' },
      { heading: 'Conclusion', text: 'Following these practices will help you build robust, scalable applications that can handle growth effectively.' },
    ] },
  { title: "Next.js 14: What's New and Why It Matters", category: 'Frontend', image: photo('photo-1555066931-4365d14bab8c'), tags: ['Next.js', 'React', 'Web Development'],
    excerpt: 'Exploring the latest features in Next.js 14 including Server Actions, improved caching, and enhanced developer experience.',
    sections: [
      { heading: 'Server Actions Revolution', text: 'Next.js 14 introduces stable Server Actions, allowing you to write server-side logic directly in your components without creating separate API routes.' },
      { heading: 'Turbopack Improvements', text: 'The new Rust-based compiler delivers significant performance improvements, making development faster and more efficient.' },
      { heading: 'Enhanced Caching', text: 'Better control over caching strategies with improved fetch API and revalidation options gives you more flexibility.' },
      { heading: 'Why Upgrade?', text: 'The combination of performance improvements, developer experience enhancements, and new features makes Next.js 14 a compelling upgrade.' },
    ] },
  { title: 'Mastering Tailwind CSS: Advanced Techniques', category: 'CSS', image: photo('photo-1507721999472-8ed4421c4af2'), tags: ['Tailwind CSS', 'Styling', 'Frontend'],
    excerpt: 'Deep dive into advanced Tailwind CSS techniques including custom plugins, dynamic theming, and performance optimization strategies.',
    sections: [
      { heading: 'Custom Plugin Development', text: 'Learn how to create custom Tailwind plugins to extend functionality and add project-specific utilities.' },
      { heading: 'Dynamic Theming', text: "Implement dark mode, light mode, and custom themes using CSS variables and Tailwind's configuration system." },
      { heading: 'Performance Optimization', text: 'Use PurgeCSS effectively, understand class name generation, and optimize your build process for production.' },
      { heading: 'Advanced Patterns', text: 'Explore component extraction, utility-first methodology, and maintaining consistency across large projects.' },
    ] },
  { title: 'Authentication Best Practices with JWT and NextAuth', category: 'Security', image: photo('photo-1614064641938-3bbee52942c7'), tags: ['Authentication', 'Security', 'NextAuth'],
    excerpt: 'Comprehensive guide to implementing secure authentication in modern web applications using JWT tokens and NextAuth.js.',
    sections: [
      { heading: 'Understanding JWT', text: 'JSON Web Tokens provide a stateless authentication mechanism. Learn how they work and when to use them effectively.' },
      { heading: 'NextAuth Implementation', text: 'Set up NextAuth with multiple providers including credentials, Google, and GitHub authentication.' },
      { heading: 'Security Considerations', text: 'Implement token refresh strategies, secure HTTP-only cookies, and protect against common vulnerabilities like XSS and CSRF.' },
      { heading: 'Session Management', text: 'Handle user sessions effectively with proper expiration, renewal, and logout mechanisms.' },
    ] },
  { title: 'MongoDB Aggregation Pipeline: A Complete Guide', category: 'Database', image: photo('photo-1544383835-bda2bc66a55d'), tags: ['MongoDB', 'Database', 'Backend'],
    excerpt: "Master MongoDB's powerful aggregation framework to perform complex data transformations and analytics efficiently.",
    sections: [
      { heading: 'Pipeline Stages', text: 'Understand core stages like $match, $group, $project, and $lookup to build powerful data transformation pipelines.' },
      { heading: 'Performance Optimization', text: 'Learn indexing strategies, understand explain plans, and optimize your aggregation queries for production.' },
      { heading: 'Real-World Examples', text: 'Practical examples including analytics dashboards, reporting systems, and complex data aggregations.' },
      { heading: 'Advanced Techniques', text: 'Explore advanced operators, window functions, and techniques for handling large datasets efficiently.' },
    ] },
  { title: 'React Performance Optimization Techniques', category: 'React', image: photo('photo-1461749280684-dccba630e2f6'), tags: ['React', 'Performance', 'Optimization'],
    excerpt: 'Practical strategies to optimize React applications including memoization, lazy loading, and efficient re-rendering patterns.',
    sections: [
      { heading: 'Memoization Strategies', text: 'Effective use of React.memo, useMemo, and useCallback to prevent unnecessary re-renders and improve performance.' },
      { heading: 'Code Splitting', text: 'Implement dynamic imports and lazy loading to reduce initial bundle size and improve load times.' },
      { heading: 'Virtual Scrolling', text: 'Handle large lists efficiently using windowing techniques and libraries like react-window.' },
      { heading: 'Profiling and Debugging', text: 'Use React DevTools Profiler to identify performance bottlenecks and optimize component rendering.' },
    ] },
];

export const contact = {
  email: 'samiulnafeez@gmail.com',
  phone: '+880 1533 865 826',
  phoneHref: 'tel:+8801533865826',
  location: 'Chittagong, Bangladesh',
} as const;
