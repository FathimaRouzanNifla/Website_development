export interface BrandInfo {
  name: string;
  tagline: string;
  mantra: string;
  catalogueTitle: string;
  edition: string;
  market: string;
  website: string;
  logoPath: string;
  serviceCategories: string[];
  disclaimer: string;
}

export const BRAND_INFO: BrandInfo = {
  name: 'GENVIBE SOLUTIONS',
  tagline: 'Technology that works for your business.',
  mantra: 'BUILD. OPERATE. GROW.',
  catalogueTitle: 'WEBSITE DESIGN & DEVELOPMENT',
  edition: 'COMMERCIAL SERVICE CATALOGUE | 2026–2027',
  market: 'SRI LANKA | INTERNATIONAL',
  website: 'www.genvibesolutions.com',
  logoPath: '/assets/aistudio/Logo_Gen_ef24a9d7.jpg',
  serviceCategories: [
    'Website Design',
    'Web Development',
    'E-Commerce',
    'Custom Applications',
  ],
  disclaimer:
    'All prices are proposed introductory rates, subject to final approval, scope, infrastructure limits and a signed service agreement. Applicable taxes and third-party fees are additional where relevant.',
};

export interface DevelopmentPackage {
  id: 'starter' | 'professional' | 'ecommerce' | 'custom';
  number: string;
  pageNumber: number;
  name: string;
  shortName: string;
  sriLankaPrice: string;
  internationalPrice: string;
  bestFor: string;
  featuresLabel: string;
  features: string[];
  importantNote?: string;
}

export const CUSTOM_APP_QUOTE_NOTE =
  'Custom applications are individually scoped and quoted.';

export const DEVELOPMENT_PACKAGES: DevelopmentPackage[] = [
  {
    id: 'starter',
    number: '01',
    pageNumber: 4,
    name: 'STARTER WEBSITE',
    shortName: 'Starter',
    sriLankaPrice: 'LKR 45,000–65,000',
    internationalPrice: 'USD 299–449',
    bestFor:
      'Freelancers, small businesses and startups that need a professional online presence.',
    featuresLabel: 'Included features',
    features: [
      'Up to 5 pages.',
      'Responsive design.',
      'Contact form.',
      'WhatsApp integration.',
      'Google Maps.',
      'Social media links.',
      'Basic SEO.',
      'Deployment assistance.',
    ],
  },
  {
    id: 'professional',
    number: '02',
    pageNumber: 5,
    name: 'PROFESSIONAL WEBSITE',
    shortName: 'Professional',
    sriLankaPrice: 'LKR 85,000–150,000',
    internationalPrice: 'USD 599–999',
    bestFor:
      'Established businesses and service providers that require a more customised digital presence.',
    featuresLabel: 'Included features',
    features: [
      'Up to 10 pages.',
      'Custom UI/UX.',
      'CMS integration.',
      'Blog or news section.',
      'Lead generation forms.',
      'SEO optimisation.',
      'Analytics integration.',
      'Performance optimisation.',
    ],
  },
  {
    id: 'ecommerce',
    number: '03',
    pageNumber: 6,
    name: 'E-COMMERCE WEBSITE',
    shortName: 'E-Commerce',
    sriLankaPrice: 'LKR 175,000–350,000',
    internationalPrice: 'USD 1,499–2,999',
    bestFor:
      'Retailers, product-based businesses and companies looking to sell online.',
    featuresLabel: 'Included features',
    features: [
      'Up to 50 initial products.',
      'Product catalogue.',
      'Shopping cart and checkout.',
      'Customer accounts.',
      'Order management.',
      'One payment gateway.',
      'Admin dashboard.',
      'Inventory tracking.',
    ],
  },
  {
    id: 'custom',
    number: '04',
    pageNumber: 7,
    name: 'CUSTOM WEB APPLICATION',
    shortName: 'Custom Web App',
    sriLankaPrice: 'LKR 350,000+',
    internationalPrice: 'USD 3,000+',
    bestFor:
      'Businesses requiring custom digital systems, specialised workflows and business-specific applications.',
    featuresLabel: 'Possible features',
    features: [
      'Custom workflows.',
      'User authentication.',
      'Role-based access.',
      'Database integration.',
      'Custom dashboards.',
      'API integrations.',
      'Reporting and analytics.',
    ],
    importantNote: 'Custom applications are individually scoped and quoted.',
  },
];

export interface SubscriptionPlan {
  id: 'sub-starter' | 'sub-business' | 'sub-store';
  planCode: string;
  pageNumber: number;
  name: string;
  fullName: string;
  monthlyLkr: string;
  monthlyUsd: string;
  setupLkr: string;
  setupUsd: string;
  idealFor: string;
  inheritsFrom?: string;
  features: string[];
  importantNote?: string;
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'sub-starter',
    planCode: 'PLAN A',
    pageNumber: 9,
    name: 'STARTER',
    fullName: 'STARTER SUBSCRIPTION',
    monthlyLkr: 'LKR 3,990',
    monthlyUsd: 'USD 29',
    setupLkr: 'LKR 10,000',
    setupUsd: 'USD 79',
    idealFor: 'Freelancers, personal brands, small businesses and startups.',
    features: [
      'Up to 5 website pages.',
      'Professional responsive design.',
      'Mobile-friendly layout.',
      'Contact form.',
      'WhatsApp integration.',
      'Social media links.',
      'Basic SEO configuration.',
      'SSL certificate.',
      'Managed hosting.',
      'Monthly backups.',
      'Security updates.',
      'Basic technical support.',
      '30 minutes of minor content updates monthly.',
    ],
  },
  {
    id: 'sub-business',
    planCode: 'PLAN B',
    pageNumber: 10,
    name: 'BUSINESS',
    fullName: 'BUSINESS SUBSCRIPTION',
    monthlyLkr: 'LKR 6,990',
    monthlyUsd: 'USD 49',
    setupLkr: 'LKR 20,000',
    setupUsd: 'USD 149',
    idealFor:
      'Established businesses, service providers and growing companies.',
    inheritsFrom: 'Everything in Starter, plus:',
    features: [
      'Up to 10 pages.',
      'Premium custom design.',
      'Blog or news section.',
      'CMS integration.',
      'Enquiry management forms.',
      'Google Analytics integration.',
      'Search Console setup.',
      'Performance monitoring.',
      'More frequent backup monitoring.',
      '1 hour of minor content updates monthly.',
      'Priority support.',
    ],
  },
  {
    id: 'sub-store',
    planCode: 'PLAN C',
    pageNumber: 11,
    name: 'ONLINE STORE',
    fullName: 'ONLINE STORE SUBSCRIPTION',
    monthlyLkr: 'LKR 14,990',
    monthlyUsd: 'USD 99',
    setupLkr: 'LKR 45,000',
    setupUsd: 'USD 299',
    idealFor:
      'Retailers, small shops and businesses selling products online.',
    inheritsFrom: 'Everything in Business, plus:',
    features: [
      'E-commerce storefront.',
      'Up to 50 initial products.',
      'Product categories.',
      'Shopping cart.',
      'Checkout.',
      'Customer accounts.',
      'Order management.',
      'One payment gateway integration.',
      'Basic inventory management.',
      'Store administration.',
      'Order notifications.',
      '2 hours of minor content updates monthly.',
    ],
    importantNote:
      'Additional products, payment gateways, shipping integrations and complex features are quoted separately.',
  },
];

export interface SubscriptionComparisonRow {
  feature: string;
  starter: string;
  business: string;
  onlineStore: string;
}

export const SUBSCRIPTION_COMPARISON: SubscriptionComparisonRow[] = [
  { feature: 'Pages', starter: '5', business: '10', onlineStore: '10' },
  { feature: 'Responsive design', starter: 'Yes', business: 'Yes', onlineStore: 'Yes' },
  { feature: 'Hosting', starter: 'Included', business: 'Included', onlineStore: 'Included' },
  { feature: 'SSL', starter: 'Included', business: 'Included', onlineStore: 'Included' },
  { feature: 'Domain connection', starter: 'Yes', business: 'Yes', onlineStore: 'Yes' },
  { feature: 'CMS', starter: 'No', business: 'Yes', onlineStore: 'Yes' },
  { feature: 'Blog', starter: 'No', business: 'Yes', onlineStore: 'Yes' },
  { feature: 'E-commerce', starter: 'No', business: 'No', onlineStore: 'Yes' },
  { feature: 'Analytics', starter: 'Basic', business: 'Yes', onlineStore: 'Yes' },
  { feature: 'Backups', starter: 'Monthly', business: 'Enhanced', onlineStore: 'Enhanced' },
  { feature: 'Security updates', starter: 'Yes', business: 'Yes', onlineStore: 'Yes' },
  { feature: 'Content updates', starter: '30 min', business: '1 hour', onlineStore: '2 hours' },
  { feature: 'Support', starter: 'Basic', business: 'Priority', onlineStore: 'Priority' },
];

export const COMPARISON_NOTE =
  'All content-update allowances are monthly and do not roll over.';

export interface AdditionalDevService {
  service: string;
  sriLanka: string;
  international: string;
  category: 'Web Builds' | 'Growth & Performance' | 'Systems & Integrations';
}

export const ADDITIONAL_DEV_SERVICES: AdditionalDevService[] = [
  { service: 'Landing page', sriLanka: 'LKR 25,000+', international: 'USD 149+', category: 'Web Builds' },
  { service: 'Portfolio website', sriLanka: 'LKR 45,000+', international: 'USD 299+', category: 'Web Builds' },
  { service: 'Website redesign', sriLanka: 'Custom quote', international: 'Custom quote', category: 'Web Builds' },
  { service: 'Additional page', sriLanka: 'LKR 5,000+', international: 'USD 35+', category: 'Web Builds' },
  { service: 'SEO setup', sriLanka: 'LKR 15,000+', international: 'USD 99+', category: 'Growth & Performance' },
  { service: 'Speed optimisation', sriLanka: 'LKR 15,000+', international: 'USD 99+', category: 'Growth & Performance' },
  { service: 'Additional language', sriLanka: 'LKR 15,000+', international: 'USD 99+', category: 'Growth & Performance' },
  { service: 'Booking system', sriLanka: 'LKR 25,000+', international: 'USD 199+', category: 'Systems & Integrations' },
  { service: 'CRM integration', sriLanka: 'LKR 20,000+', international: 'USD 149+', category: 'Systems & Integrations' },
  { service: 'Custom dashboard', sriLanka: 'LKR 40,000+', international: 'USD 299+', category: 'Systems & Integrations' },
  { service: 'AI integration', sriLanka: 'Custom quote', international: 'Custom quote', category: 'Systems & Integrations' },
];

export interface RedesignService {
  number: string;
  title: string;
  description: string;
}

export const REDESIGN_SERVICES: RedesignService[] = [
  {
    number: '01',
    title: 'Business Website Redesign',
    description:
      'Refresh outdated corporate websites with clearer structure, modern visual presentation, mobile responsiveness and stronger enquiry flows.',
  },
  {
    number: '02',
    title: 'E-Commerce Website Redesign',
    description:
      'Improve storefront navigation, product discovery, checkout clarity and mobile purchasing usability to better support online sales.',
  },
  {
    number: '03',
    title: 'SaaS Platform Redesign',
    description:
      'Re-architect multi-page software interfaces, user journeys and design consistency across growing web applications and SaaS products.',
  },
  {
    number: '04',
    title: 'SaaS Dashboard UI/UX Redesign',
    description:
      'Refine complex data views, navigation hierarchies, controls and everyday workflow ergonomics for faster, clearer user interaction.',
  },
];

export interface RedesignAuditStep {
  number: string;
  title: string;
  description: string;
}

export const REDESIGN_AUDIT_STEPS: RedesignAuditStep[] = [
  {
    number: '01',
    title: 'Audit & Review',
    description:
      'We first audit and review your existing website or SaaS platform, previous designs, UI/UX, functionality and technical requirements.',
  },
  {
    number: '02',
    title: 'Requirements Discovery',
    description:
      'We align on business goals, usability gaps, priority pages or modules, integrations and performance objectives.',
  },
  {
    number: '03',
    title: 'Customised Scope & Timeline',
    description:
      'After understanding your requirements, we prepare a customised project scope, deliverable list and realistic delivery timeline.',
  },
  {
    number: '04',
    title: 'Custom Quotation',
    description:
      'You receive a tailored project quotation based directly on the audit findings and confirmed project requirements.',
  },
];

export const REDESIGN_REVIEW_AREAS: string[] = [
  'Existing website or SaaS platform',
  'Previous designs & brand assets',
  'UI/UX flows & usability gaps',
  'Current functionality & features',
  'Technical requirements & stack',
  'Content structure & scalability',
];

export const REDESIGN_PRICING_NOTE =
  'Redesign services have no fixed prices. Pricing depends on the audit findings and project requirements.';

export interface SubscriptionAddon {
  service: string;
  monthlyPrice: string;
  category: 'Technical Support' | 'Website Management' | 'Marketing Services';
}

export const SUBSCRIPTION_ADDONS: SubscriptionAddon[] = [
  { service: 'Enhanced backup retention', monthlyPrice: 'From LKR 1,500', category: 'Technical Support' },
  { service: 'Advanced monitoring', monthlyPrice: 'From LKR 2,500', category: 'Technical Support' },
  { service: 'Additional support hours', monthlyPrice: 'From LKR 2,500/hour', category: 'Technical Support' },
  { service: 'Additional content update allowance', monthlyPrice: 'From LKR 2,000', category: 'Website Management' },
  { service: 'Managed business email', monthlyPrice: 'Provider pricing + management fee', category: 'Website Management' },
  { service: 'Advanced SEO management', monthlyPrice: 'Custom monthly quote', category: 'Marketing Services' },
  { service: 'Social media management', monthlyPrice: 'Custom monthly quote', category: 'Marketing Services' },
];

export const SUBSCRIPTION_ADDON_NOTE =
  'Third-party service subscriptions are billed separately.';

export interface ExclusionGroup {
  number: string;
  title: string;
  items: string[];
}

export const EXCLUSION_GROUPS: ExclusionGroup[] = [
  {
    number: '01',
    title: 'Infrastructure & Software',
    items: [
      'Domain registration and annual renewal.',
      'Premium hosting upgrades.',
      'Paid themes and plugins.',
    ],
  },
  {
    number: '02',
    title: 'Content & Creative Assets',
    items: [
      'Premium stock photography.',
      'Professional copywriting.',
      'Translation services.',
      'Bulk product data entry.',
    ],
  },
  {
    number: '03',
    title: 'Third-Party & Transaction Fees',
    items: [
      'Payment gateway transaction charges.',
      'Payment gateway provider fees.',
      'SMS charges.',
      'Third-party API fees.',
    ],
  },
  {
    number: '04',
    title: 'Marketing & Major Scope',
    items: [
      'Paid advertising.',
      'Advanced SEO campaigns.',
      'Major feature development.',
      'Custom software integrations.',
      'Additional development beyond agreed allowances.',
    ],
  },
];

export const EXCLUSION_NOTE =
  'Any additional work requires approval before implementation.';

export interface ProcessStage {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  { number: '01', title: 'DISCOVERY', description: 'Understand the business and its requirements.' },
  { number: '02', title: 'PROPOSAL', description: 'Recommend a suitable package.' },
  { number: '03', title: 'ONBOARDING', description: 'Collect business details, content and assets.' },
  { number: '04', title: 'DESIGN', description: 'Prepare the approved website design.' },
  { number: '05', title: 'DEVELOPMENT', description: 'Implement the website and features.' },
  { number: '06', title: 'TESTING', description: 'Validate functionality and responsiveness.' },
  { number: '07', title: 'LAUNCH', description: 'Deploy the production website.' },
  { number: '08', title: 'ONGOING SERVICE', description: 'Provide hosting, maintenance and support according to the selected plan.' },
];

export interface PaymentMilestone {
  milestone: string;
  percentage: number;
  label: string;
  detail: string;
}

export const PAYMENT_MILESTONES: PaymentMilestone[] = [
  {
    milestone: 'Project confirmation',
    percentage: 50,
    label: '50%',
    detail: 'Initiates onboarding, planning and project scheduling.',
  },
  {
    milestone: 'Development completion',
    percentage: 40,
    label: '40%',
    detail: 'Due once development is completed for review and testing.',
  },
  {
    milestone: 'Final approval and handover',
    percentage: 10,
    label: '10%',
    detail: 'Final settlement prior to production handover.',
  },
];

export const PAYMENT_MILESTONE_NOTE =
  'Custom projects may use milestone-based payment schedules.';

export const SUBSCRIPTION_INCLUDED_TERMS: string[] = [
  'Website hosting on the agreed infrastructure.',
  'SSL configuration.',
  'Technical maintenance.',
  'Security and dependency updates where applicable.',
  'Website backups.',
  'Basic uptime and health monitoring.',
  'Technical support.',
  'The content-update allowance of the selected plan.',
];

export const SUBSCRIPTION_DURATION_TERMS: string[] = [
  'Minimum subscription: 12 months.',
  'Monthly billing after initial setup.',
  'Annual payment options may be available.',
  'Subscription renewal is subject to the agreed terms.',
];

export const SUBSCRIPTION_OWNERSHIP_INTRO =
  'The subscription is a managed website service, not an outright website purchase.';

export const SUBSCRIPTION_OWNERSHIP_TERMS: string[] = [
  'The customer retains ownership of their domain and supplied business content.',
  'GenVibe manages the website and underlying service infrastructure during the subscription.',
  'Source-code and full website transfer are not automatically included in subscription plans.',
  'Customers can request a separately priced ownership buyout and migration.',
  'On cancellation, hosting and managed services end according to the contract.',
  'Reasonable export of customer-owned content and data will be provided in an agreed format, subject to applicable technical and contractual limitations.',
];

export const SUBSCRIPTION_BILLING_TERMS: string[] = [
  'Initial setup fee is payable before development begins.',
  'Monthly subscription begins according to the agreed billing schedule.',
  'Minimum subscription commitment is 12 months.',
  'Annual payment discounts may be offered.',
  'Late payments may result in temporary service suspension following notice.',
  'Hosting, domain and third-party charges are governed by the selected plan and agreement.',
  'Additional work is invoiced separately.',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do I need to pay the full website development cost upfront?',
    answer:
      'No. Choose a subscription plan and pay a smaller setup fee followed by monthly payments.',
  },
  {
    question: 'Does the subscription include hosting?',
    answer:
      'Yes. Standard hosting, SSL and technical maintenance are included within the agreed usage limits.',
  },
  {
    question: 'Do I own the website?',
    answer:
      'Subscription plans provide access to a managed website service. Full source-code ownership and transfer are available through a separate purchase arrangement.',
  },
  {
    question: 'Can I upgrade my plan?',
    answer:
      'Yes. You can request an upgrade when your business requirements grow. Additional fees may apply.',
  },
  {
    question: 'Can I cancel my subscription?',
    answer:
      'Subscriptions are subject to a minimum 12-month commitment and the agreed cancellation terms.',
  },
  {
    question: 'Are domain and email services included?',
    answer:
      'Domain connection is supported, but domain registration and business email subscriptions are separate unless explicitly stated otherwise.',
  },
  {
    question: 'Can I request new features?',
    answer: 'Yes. Custom functionality is assessed and quoted separately.',
  },
];

export interface RecommendationOption {
  id: string;
  requirement: string;
  recommended: string;
  modelType: 'One-Time Development' | 'Website Subscription';
  priceSummary: string;
  internationalSummary: string;
  targetPage: number;
}

export const RECOMMENDATION_OPTIONS: RecommendationOption[] = [
  {
    id: 'simple-site',
    requirement: 'I need a simple professional website.',
    recommended: 'STARTER WEBSITE',
    modelType: 'One-Time Development',
    priceSummary: 'LKR 45,000–65,000',
    internationalSummary: 'USD 299–449',
    targetPage: 4,
  },
  {
    id: 'custom-business',
    requirement: 'I need a customised business website.',
    recommended: 'PROFESSIONAL WEBSITE',
    modelType: 'One-Time Development',
    priceSummary: 'LKR 85,000–150,000',
    internationalSummary: 'USD 599–999',
    targetPage: 5,
  },
  {
    id: 'sell-online',
    requirement: 'I want to sell products online.',
    recommended: 'E-COMMERCE WEBSITE',
    modelType: 'One-Time Development',
    priceSummary: 'LKR 175,000–350,000',
    internationalSummary: 'USD 1,499–2,999',
    targetPage: 6,
  },
  {
    id: 'specialised-app',
    requirement: 'I need a specialised business application.',
    recommended: 'CUSTOM WEB APPLICATION',
    modelType: 'One-Time Development',
    priceSummary: 'LKR 350,000+',
    internationalSummary: 'USD 3,000+',
    targetPage: 7,
  },
  {
    id: 'low-upfront',
    requirement: 'I want a website without a large upfront development cost.',
    recommended: 'WEBSITE SUBSCRIPTION',
    modelType: 'Website Subscription',
    priceSummary: 'From LKR 3,990 / month',
    internationalSummary: 'From USD 29 / month',
    targetPage: 8,
  },
  {
    id: 'managed-basic',
    requirement: 'I need a managed website with basic features.',
    recommended: 'STARTER SUBSCRIPTION',
    modelType: 'Website Subscription',
    priceSummary: 'LKR 3,990 / month · Setup LKR 10,000',
    internationalSummary: 'USD 29 / month · Setup USD 79',
    targetPage: 9,
  },
  {
    id: 'managed-cms',
    requirement: 'I need a professional website with CMS and analytics.',
    recommended: 'BUSINESS SUBSCRIPTION',
    modelType: 'Website Subscription',
    priceSummary: 'LKR 6,990 / month · Setup LKR 20,000',
    internationalSummary: 'USD 49 / month · Setup USD 149',
    targetPage: 10,
  },
  {
    id: 'managed-store',
    requirement: 'I want to launch an online store with managed support.',
    recommended: 'ONLINE STORE SUBSCRIPTION',
    modelType: 'Website Subscription',
    priceSummary: 'LKR 14,990 / month · Setup LKR 45,000',
    internationalSummary: 'USD 99 / month · Setup USD 299',
    targetPage: 11,
  },
];

export interface CataloguePageMeta {
  pageNumber: number;
  label: string;
  section: string;
  shortTitle: string;
}

export const TOTAL_PAGES = 24;

export const CATALOGUE_PAGES: CataloguePageMeta[] = [
  { pageNumber: 1, label: 'Cover', section: 'Publication', shortTitle: 'Front Cover' },
  { pageNumber: 2, label: 'Introduction', section: 'Overview', shortTitle: 'Two Flexible Ways' },
  { pageNumber: 3, label: 'One-Time Development', section: 'Development', shortTitle: 'Overview & Pricing' },
  { pageNumber: 4, label: 'Starter Website', section: 'Development', shortTitle: 'LKR 45K–65K' },
  { pageNumber: 5, label: 'Professional Website', section: 'Development', shortTitle: 'LKR 85K–150K' },
  { pageNumber: 6, label: 'E-Commerce Website', section: 'Development', shortTitle: 'LKR 175K–350K' },
  { pageNumber: 7, label: 'Custom Web Application', section: 'Development', shortTitle: 'LKR 350K+' },
  { pageNumber: 8, label: 'Subscription Introduction', section: 'Subscriptions', shortTitle: 'Managed Monthly' },
  { pageNumber: 9, label: 'Starter Subscription', section: 'Subscriptions', shortTitle: 'Plan A · LKR 3,990' },
  { pageNumber: 10, label: 'Business Subscription', section: 'Subscriptions', shortTitle: 'Plan B · LKR 6,990' },
  { pageNumber: 11, label: 'Online Store Subscription', section: 'Subscriptions', shortTitle: 'Plan C · LKR 14,990' },
  { pageNumber: 12, label: 'Subscription Comparison', section: 'Subscriptions', shortTitle: 'Feature Matrix' },
  { pageNumber: 13, label: 'Additional Development Services', section: 'Extensions', shortTitle: 'Extend Your Site' },
  { pageNumber: 14, label: 'Website & SaaS Redesign', section: 'Redesign', shortTitle: 'Custom Quotation' },
  { pageNumber: 15, label: 'Redesign Audit & Process', section: 'Redesign', shortTitle: 'Audit First · Scope' },
  { pageNumber: 16, label: 'Subscription Add-ons', section: 'Add-ons', shortTitle: 'Monthly Support' },
  { pageNumber: 17, label: "What's Not Included", section: 'Scope', shortTitle: 'Clear Boundaries' },
  { pageNumber: 18, label: 'Development Process', section: 'Process', shortTitle: '8-Stage Journey' },
  { pageNumber: 19, label: 'Commercial Terms', section: 'Terms', shortTitle: '50 / 40 / 10 Split' },
  { pageNumber: 20, label: 'Subscription Terms', section: 'Terms', shortTitle: 'Conditions & Ownership' },
  { pageNumber: 21, label: 'Payment Terms', section: 'Terms', shortTitle: 'Transparent Billing' },
  { pageNumber: 22, label: 'FAQs', section: 'Guidance', shortTitle: 'Common Questions' },
  { pageNumber: 23, label: 'Package Recommendation', section: 'Guidance', shortTitle: 'Find Your Solution' },
  { pageNumber: 24, label: 'Contact', section: 'Back Cover', shortTitle: 'Back Cover' },
];
