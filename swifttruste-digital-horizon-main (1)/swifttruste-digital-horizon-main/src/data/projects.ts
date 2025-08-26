export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  demoUrl?: string;
  githubUrl?: string;
  features: string[];
}

export const projects: Project[] = [
  // Web Development Projects
  {
    id: 'ecommerce-platform',
    title: 'NextCommerce Platform',
    description: 'Modern e-commerce platform with real-time inventory, payment integration, and AI-powered recommendations.',
    image: '/api/placeholder/600/400',
    technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL', 'Redis'],
    category: 'web-development',
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/example',
    features: ['Real-time inventory', 'Payment processing', 'AI recommendations', 'Admin dashboard']
  },
  {
    id: 'saas-dashboard',
    title: 'Analytics SaaS Dashboard',
    description: 'Comprehensive analytics dashboard with real-time data visualization and custom reporting.',
    image: '/api/placeholder/600/400',
    technologies: ['React', 'D3.js', 'Node.js', 'MongoDB', 'Socket.io'],
    category: 'web-development',
    demoUrl: 'https://demo.example.com',
    features: ['Real-time analytics', 'Custom reports', 'Team collaboration', 'API integration']
  },

  // Logo Design Projects
  {
    id: 'tech-startup-logo',
    title: 'TechVision Startup Logo',
    description: 'Modern, minimalist logo design for a cutting-edge AI startup with scalable brand identity.',
    image: '/api/placeholder/600/400',
    technologies: ['Adobe Illustrator', 'Figma', 'Brand Guidelines'],
    category: 'logo-design',
    features: ['Scalable vector format', 'Multiple variations', 'Brand guidelines', 'Color psychology']
  },
  {
    id: 'restaurant-branding',
    title: 'Artisan Bistro Branding',
    description: 'Complete brand identity including logo, menu design, and marketing materials for upscale restaurant.',
    image: '/api/placeholder/600/400',
    technologies: ['Adobe Creative Suite', 'Print Design', 'Typography'],
    category: 'logo-design',
    features: ['Logo design', 'Menu layouts', 'Business cards', 'Signage design']
  },

  // AI Agents Projects
  {
    id: 'customer-service-bot',
    title: 'AI Customer Service Agent',
    description: 'Intelligent chatbot with natural language processing for 24/7 customer support.',
    image: '/api/placeholder/600/400',
    technologies: ['OpenAI GPT-4', 'LangChain', 'Python', 'FastAPI', 'PostgreSQL'],
    category: 'ai-agents',
    demoUrl: 'https://demo.example.com',
    features: ['Natural language understanding', 'Context awareness', 'Multi-language support', 'Integration APIs']
  },
  {
    id: 'sales-automation-ai',
    title: 'Sales Automation AI',
    description: 'AI-powered sales assistant that qualifies leads, schedules meetings, and provides insights.',
    image: '/api/placeholder/600/400',
    technologies: ['OpenAI', 'Zapier', 'CRM Integration', 'Python', 'Machine Learning'],
    category: 'ai-agents',
    features: ['Lead qualification', 'Meeting scheduling', 'Sales insights', 'CRM integration']
  },

  // Fullstack Development Projects
  {
    id: 'social-platform',
    title: 'Community Social Platform',
    description: 'Full-featured social platform with real-time messaging, content sharing, and community features.',
    image: '/api/placeholder/600/400',
    technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Redis', 'AWS'],
    category: 'fullstack-development',
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/example',
    features: ['Real-time messaging', 'Content management', 'User profiles', 'Community groups']
  },
  {
    id: 'project-management',
    title: 'Project Management Suite',
    description: 'Comprehensive project management tool with team collaboration, time tracking, and reporting.',
    image: '/api/placeholder/600/400',
    technologies: ['Vue.js', 'Express.js', 'PostgreSQL', 'Docker', 'Kubernetes'],
    category: 'fullstack-development',
    features: ['Task management', 'Team collaboration', 'Time tracking', 'Advanced reporting']
  },

  // Cyber Security Projects
  {
    id: 'security-audit-tool',
    title: 'Web Security Audit Tool',
    description: 'Automated security scanning tool that identifies vulnerabilities in web applications.',
    image: '/api/placeholder/600/400',
    technologies: ['Python', 'OWASP', 'Security Frameworks', 'Docker'],
    category: 'cyber-security',
    features: ['Vulnerability scanning', 'Compliance reporting', 'Risk assessment', 'Automated alerts']
  },
  {
    id: 'encryption-service',
    title: 'Enterprise Encryption Service',
    description: 'End-to-end encryption service for secure data transmission and storage.',
    image: '/api/placeholder/600/400',
    technologies: ['Cryptography', 'Node.js', 'HSM', 'Security Protocols'],
    category: 'cyber-security',
    features: ['End-to-end encryption', 'Key management', 'Audit trails', 'Compliance ready']
  },

  // SEO Projects
  {
    id: 'seo-optimization',
    title: 'E-commerce SEO Optimization',
    description: 'Complete SEO overhaul resulting in 300% organic traffic increase for major e-commerce site.',
    image: '/api/placeholder/600/400',
    technologies: ['Technical SEO', 'Content Strategy', 'Analytics', 'Schema Markup'],
    category: 'seo',
    features: ['Technical optimization', 'Content strategy', 'Link building', 'Performance monitoring']
  },
  {
    id: 'local-seo-campaign',
    title: 'Local SEO Campaign',
    description: 'Local SEO strategy that dominated Google My Business listings for restaurant chain.',
    image: '/api/placeholder/600/400',
    technologies: ['Local SEO', 'Google My Business', 'Citations', 'Reviews Management'],
    category: 'seo',
    features: ['Local optimization', 'GMB management', 'Review strategy', 'Local citations']
  },

  // Digital Marketing Projects
  {
    id: 'social-media-campaign',
    title: 'Viral Social Media Campaign',
    description: 'Multi-platform social media campaign that generated 10M+ impressions and 50K+ conversions.',
    image: '/api/placeholder/600/400',
    technologies: ['Social Media Tools', 'Analytics', 'Content Creation', 'Ad Platforms'],
    category: 'digital-marketing',
    features: ['Multi-platform strategy', 'Content creation', 'Influencer partnerships', 'ROI tracking']
  },
  {
    id: 'email-automation',
    title: 'Email Marketing Automation',
    description: 'Sophisticated email marketing automation system with behavioral triggers and personalization.',
    image: '/api/placeholder/600/400',
    technologies: ['Mailchimp', 'Automation Tools', 'A/B Testing', 'Analytics'],
    category: 'digital-marketing',
    features: ['Behavioral triggers', 'Personalization', 'A/B testing', 'Advanced segmentation']
  },

  // Training Projects
  {
    id: 'coding-bootcamp',
    title: 'Full-Stack Development Bootcamp',
    description: '12-week intensive bootcamp with 95% job placement rate for aspiring developers.',
    image: '/api/placeholder/600/400',
    technologies: ['Curriculum Design', 'LMS', 'Project-Based Learning'],
    category: 'training',
    features: ['Hands-on projects', 'Mentorship program', 'Job placement', 'Industry partnerships']
  },
  {
    id: 'ai-workshop-series',
    title: 'AI/ML Workshop Series',
    description: 'Comprehensive AI and Machine Learning workshop series for business professionals.',
    image: '/api/placeholder/600/400',
    technologies: ['Python', 'TensorFlow', 'Business Applications'],
    category: 'training',
    features: ['Practical applications', 'Business cases', 'Hands-on labs', 'Certification']
  },

  // Internship Projects
  {
    id: 'startup-incubator',
    title: 'Startup Incubator Platform',
    description: 'Platform connecting startups with mentors, investors, and resources built by intern team.',
    image: '/api/placeholder/600/400',
    technologies: ['React', 'Node.js', 'MongoDB', 'Team Collaboration'],
    category: 'internships',
    features: ['Mentor matching', 'Resource library', 'Progress tracking', 'Community features']
  },
  {
    id: 'mobile-app-intern',
    title: 'Fitness Tracking Mobile App',
    description: 'Cross-platform fitness app developed by our mobile development intern team.',
    image: '/api/placeholder/600/400',
    technologies: ['React Native', 'Firebase', 'Health APIs', 'UI/UX Design'],
    category: 'internships',
    features: ['Activity tracking', 'Social features', 'Goal setting', 'Progress analytics']
  }
];

export const getProjectsByCategory = (category: string): Project[] => {
  return projects.filter(project => project.category === category);
};

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id);
};