export const navigationItems = [
  {
    name: 'Platform',
    hasDropdown: true,
    items: [
      { name: 'Features', link: '#features' },
      { name: 'Security', link: '#security' },
      { name: 'Integrations', link: '#integrations' }
    ]
  },
  {
    name: 'Solutions',
    hasDropdown: true,
    items: [
      { name: 'For Startups', link: '#startups' },
      { name: 'For Agencies', link: '#agencies' },
      { name: 'For Developers', link: '#developers' }
    ]
  },
  { name: 'Pricing', link: '/pricing' },
  { name: 'Self-Hosted', link: '/self-hosted' },
  {
    name: 'Resources',
    hasDropdown: true,
    items: [
      { name: 'Documentation', link: '#docs' },
      { name: 'Blog', link: '#blog' },
      { name: 'Support', link: '#support' }
    ]
  }
];

export const heroTestimonials = [
  {
    id: 1,
    quote: 'Mailcoach has all the features that matter and none of the miserable bloat of those other platforms.',
    author: 'Jack McDade',
    role: 'Founder, Statamic',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jack'
  },
  {
    id: 2,
    quote: 'I\'ve used SendGrid, Mailchimp & Mandrill. Nothing compares to Mailcoach. 100/100.',
    author: 'Brent Roose',
    role: 'Developer Advocate, PhpStorm',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Brent'
  }
];

export const features = [
  {
    id: 1,
    icon: 'Inbox',
    category: 'Campaigns',
    title: 'Build audiences with email',
    badge: 'NEW',
    badgeText: 'Test multiple emails, send the most effective one.',
    description: 'Send marketing emails with all the features you need — including segmentation, split testing and helpful analytics.',
    cta: 'More about campaigns',
    illustration: 'growth'
  },
  {
    id: 2,
    icon: 'Settings',
    category: 'Automations',
    title: 'Set up powerful automations',
    description: 'Create multi-step email sequences that send automatically based on subscriber actions and behaviors.',
    cta: 'More about automations',
    illustration: 'automation'
  },
  {
    id: 3,
    icon: 'Zap',
    category: 'Transactional',
    title: 'Send transactional emails',
    description: 'Deliver order confirmations, password resets, and other triggered emails reliably and at scale.',
    cta: 'More about transactional',
    illustration: 'transactional'
  }
];

export const testimonials = [
  {
    id: 3,
    quote: 'Having used other marketing platforms, I was super pleased to see Mailcoach. It\'s a breath of fresh air.',
    author: 'Simon Hamp',
    role: 'Freelance Software Engineer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Simon'
  },
  {
    id: 4,
    quote: 'Mailcoach is the perfect balance of simplicity and power. It does exactly what we need.',
    author: 'Sarah Chen',
    role: 'Product Manager, TechCorp',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
  },
  {
    id: 5,
    quote: 'The developer experience is outstanding. Setting up was a breeze and the API is intuitive.',
    author: 'Marcus Johnson',
    role: 'CTO, StartupHub',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus'
  }
];

export const pricingFeatures = [
  'Unlimited campaigns',
  'Advanced segmentation',
  'A/B split testing',
  'Detailed analytics',
  'Email automations',
  'Multiple email editors',
  'API access',
  'GDPR compliant'
];

export const footerLinks = {
  product: [
    { name: 'Features', link: '#features' },
    { name: 'Pricing', link: '#pricing' },
    { name: 'Security', link: '#security' },
    { name: 'Roadmap', link: '#roadmap' }
  ],
  resources: [
    { name: 'Documentation', link: '#docs' },
    { name: 'API Reference', link: '#api' },
    { name: 'Guides', link: '#guides' },
    { name: 'Blog', link: '#blog' }
  ],
  company: [
    { name: 'About', link: '#about' },
    { name: 'Careers', link: '#careers' },
    { name: 'Contact', link: '#contact' },
    { name: 'Partners', link: '#partners' }
  ],
  legal: [
    { name: 'Privacy', link: '#privacy' },
    { name: 'Terms', link: '#terms' },
    { name: 'Cookie Policy', link: '#cookies' }
  ]
};
