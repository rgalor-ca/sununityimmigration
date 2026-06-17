import { AfterViewInit, ChangeDetectorRef, Component, HostListener, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  Consultant,
  EducationScoreOption,
  Faq,
  FeeItem,
  InsightItem,
  NavItem,
  Pathway,
  ProcessStep,
  Review,
  SanityContentService,
  ServiceItem,
  SiteContent,
  WhyItem,
} from './sanity-content.service';

interface AssessmentForm {
  goal: string;
  destination: string;
  status: string;
  timeline: string;
}

interface CsrForm {
  age: number;
  education: number;
  language: number;
  foreignWork: number;
  canadianEducation: number;
  pnp: boolean;
  sibling: boolean;
}

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  goal: string;
  message: string;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewInit, OnInit {
  protected phoneDisplay = '+1 (647) 862-8724';
  protected phoneHref = 'tel:+16478628724';
  protected googleReviewUrl =
    'https://search.google.com/local/writereview?placeid=ChIJu3paYB5F04kRXi4XWpnqsFw';
  protected facebookUrl =
    'https://www.facebook.com/people/SUN-UNITY-Immigration/61587823700401/';
  protected whatsappUrl = 'https://wa.me/16478628724';
  protected logoUrl = '/assets/sun-unity-logo.png';
  protected credentialImage = '/assets/icef-accredited.jpg';
  protected contactImage = '/assets/consultation-support.jpg';
  protected readonly currentYear = new Date().getFullYear();
  protected serviceCategories = [
    'All',
    'Immigration',
    'Family',
    'Study',
    'Work',
    'Other',
  ];
  protected assessmentGoals = ['Study', 'Work', 'Family', 'Permanent Residence'];
  protected assessmentDestinations = ['Canada', 'Spain', 'Germany', 'United States'];
  protected assessmentStatuses = [
    'Outside Canada',
    'International Student',
    'Worker',
    'Visitor',
    'With Family in Canada',
  ];
  protected assessmentTimelines = ['0-6 months', '6-12 months', '1-2 years', 'Still planning'];
  protected educationScores: EducationScoreOption[] = [
    { label: 'No post-secondary credential', value: 0 },
    { label: 'One-year credential', value: 84 },
    { label: "Bachelor's degree", value: 112 },
    { label: 'Two or more credentials', value: 126 },
    { label: "Master's or professional degree", value: 135 },
    { label: 'Doctoral degree', value: 150 },
  ];
  protected activeServiceCategory = 'All';
  protected serviceSearch = '';
  protected siteSearch = '';
  protected showBooking = false;
  protected showPortal = false;
  protected bookingSubmitted = false;
  protected isHeaderCompact = false;
  protected heroParallax = 0;
  protected heroCopyParallax = 0;
  protected heroProofParallax = 0;
  protected siteText: Record<string, string> = {};
  private prefersReducedMotion = false;

  constructor(
    private readonly sanityContent: SanityContentService,
    private readonly changeDetector: ChangeDetectorRef,
  ) {}

  protected navItems: NavItem[] = [
    { label: 'Services', href: '#services' },
    { label: 'Pathways', href: '#pathways' },
    { label: 'Process', href: '#process' },
    { label: 'Calculator', href: '#calculator' },
    { label: 'Fees', href: '#fees' },
    { label: 'Team', href: '#team' },
    { label: 'FAQ', href: '#faq' },
  ];

  protected assessment: AssessmentForm = {
    goal: 'Study',
    destination: 'Canada',
    status: 'Outside Canada',
    timeline: '0-6 months',
  };

  protected crs: CsrForm = {
    age: 29,
    education: 120,
    language: 124,
    foreignWork: 50,
    canadianEducation: 0,
    pnp: false,
    sibling: false,
  };

  protected contactForm: ContactForm = {
    name: '',
    email: '',
    phone: '',
    goal: 'Study Permit',
    message: '',
  };

  protected services: ServiceItem[] = [
    {
      title: 'Express Entry Strategy',
      category: 'Immigration',
      description:
        'Profile review, CRS improvement planning, document strategy, and application support for skilled workers.',
      tags: ['Express Entry', 'CRS', 'Permanent Residence'],
    },
    {
      title: 'Provincial Nominee Programs',
      category: 'Immigration',
      description:
        'Pathway matching for provincial nomination options based on work, education, language, and location.',
      tags: ['PNP', 'Nomination', 'Canada'],
    },
    {
      title: 'Study Permit & School Pathway',
      category: 'Study',
      description:
        'Support for school selection, study permit planning, extensions, and study-to-PR pathway strategy.',
      tags: ['Study Permit', 'International Student', 'LOA'],
    },
    {
      title: 'Post-Graduation Work Permit',
      category: 'Work',
      description:
        'PGWP planning, review, and transition support for graduates preparing for work and permanent residence.',
      tags: ['PGWP', 'Graduate', 'Work Permit'],
    },
    {
      title: 'Family Sponsorship',
      category: 'Family',
      description:
        'Guidance for spouses, partners, children, parents, and relatives through sponsorship requirements.',
      tags: ['Spouse', 'Parents', 'Family Class'],
    },
    {
      title: 'Visitor Visa & Super Visa',
      category: 'Family',
      description:
        'Temporary residence planning for family visits, tourism, reunification, and parent/grandparent visits.',
      tags: ['Visitor Visa', 'Super Visa', 'Temporary Residence'],
    },
    {
      title: 'Work Permit Pathways',
      category: 'Work',
      description:
        'Support for employer-specific and open work permit pathways, including family-related work options.',
      tags: ['Work Permit', 'Employer', 'Open Work Permit'],
    },
    {
      title: 'Citizenship, PR Card & Status',
      category: 'Other',
      description:
        'Help with citizenship planning, PR card renewal, restoration, extensions, and document replacement.',
      tags: ['Citizenship', 'PR Card', 'Status Extension'],
    },
  ];

  protected whyItems: WhyItem[] = [
    {
      title: 'Knowledge and Experience',
      description:
        'Guidance grounded in lived immigration experience, current rules, and practical pathway strategy.',
    },
    {
      title: 'Strategic and Ethical Guidance',
      description:
        'Clear options, realistic expectations, and transparent next steps before you commit to an application.',
    },
    {
      title: 'Personalized Approach',
      description:
        'Every plan is tailored to your family, education, work history, destination, and timeline.',
    },
    {
      title: 'Client-Centred Service',
      description:
        'Organized support, proactive follow-up, and simple communication from assessment to decision.',
    },
  ];

  protected fees: FeeItem[] = [
    {
      service: 'Initial Consultation',
      range: 'Call to confirm',
      note: 'Profile review, strategy discussion, and next-step plan.',
    },
    {
      service: 'Application Review',
      range: 'Case-based',
      note: 'For clients who prepare documents and want a professional review before submission.',
    },
    {
      service: 'Full Representation',
      range: 'Case-based',
      note: 'End-to-end support for document strategy, forms, submission, and follow-up.',
    },
  ];

  protected insights: InsightItem[] = [
    {
      type: 'Event',
      title: 'Study-to-PR Planning Session',
      description:
        'A practical overview for international students planning school, work, and permanent residence.',
    },
    {
      type: 'Blog',
      title: 'How to Prepare Strong Immigration Documents',
      description:
        'What to organize before your consultation and how to reduce avoidable application delays.',
    },
    {
      type: 'Guide',
      title: 'Choosing the Right Pathway',
      description:
        'A plain-language guide to matching your goals with study, work, family, and PR options.',
    },
  ];

  protected pathways: Pathway[] = [
    {
      country: 'Canada',
      image: '/assets/pathway-canada.png',
      summary:
        'We help skilled workers, families, and graduates find the best immigration pathway and guide them through the application process.',
    },
    {
      country: 'Spain',
      image: '/assets/pathway-spain.png',
      summary:
        'We assist with work, study, and residency visas, ensuring your application is complete and meets current requirements.',
    },
    {
      country: 'Germany',
      image: '/assets/pathway-germany.webp',
      summary:
        'We support skilled professionals and students by matching the right visa and handling the application process efficiently.',
    },
    {
      country: 'United States',
      image: '/assets/pathway-united-states.png',
      summary:
        'We guide applicants through work, study, and family-based visas with clear steps and complete documentation.',
    },
  ];

  protected workProcess: ProcessStep[] = [
    {
      number: '01',
      title: 'Pre-Assessment',
      description:
        'Complete a guided profile check so we can identify study, work, family, and permanent residence options.',
    },
    {
      number: '02',
      title: 'Consultation',
      description:
        'We review eligibility, explain risks, compare pathways, and map out a practical strategy.',
    },
    {
      number: '03',
      title: 'Application Preparation & Submission',
      description:
        'We prepare, review, and submit complete applications, then support follow-up until a decision.',
    },
  ];

  protected consultants: Consultant[] = [
    {
      name: 'Ate Oshin',
      role: 'Registered Canadian Immigration Consultant',
      image: '/assets/ate-oshin.webp',
      bio: 'Princess Sun, also known as Ate Oshin, is an experienced RCIC (Regulated Canadian Immigration Consultant), former international student, and Co-Founder of Sun Unity Immigration, dedicated to guiding students and families through their Canadian immigration journey.',
    },
    {
      name: 'Kuya Nikki',
      role: 'Education Consultant',
      image: '/assets/kuya-nikki.jpg',
      bio: 'Nick Sun, also known as Kuya Nikki, is the CEO & Founder of Sun Unity Immigration and an Education Consultant dedicated to helping international students begin their journey in Canada.',
    },
  ];

  protected reviews: Review[] = [
    {
      name: 'Ucci Salcedo',
      quote:
        'Sun Unity Immigration has been with me every step of the way. They helped with my initial study permit application, obtaining LOAs, and later guided my PGWP DIY review and submission session. Ate Oshin is patient, kind, and generous with her time.',
    },
    {
      name: 'Arianne Calderon',
      quote:
        'Ate Oshin and Kuya Nick are incredibly helpful and hands-on throughout the consultation process. They explain everything clearly, making the experience feel genuine, personalized, comfortable, and trustworthy.',
    },
    {
      name: 'G-net Magro',
      quote:
        'I am very thankful to Kuya Nikki and Ate Oshin. They genuinely care, communicate promptly, listen patiently, and make you feel fully supported throughout the entire process.',
    },
    {
      name: 'Roselle Oben',
      quote:
        'During stressful times, they were always available whenever I had questions or needed assistance. They explained everything clearly and guided me throughout the entire process.',
    },
  ];

  protected faqs: Faq[] = [
    {
      question: 'Do I need a consultation before applying?',
      answer:
        'Yes. A consultation helps us assess your case and recommend the best pathway.',
    },
    {
      question: 'Are you a licensed immigration consultant?',
      answer:
        'Yes. Our consultant is fully registered and authorized to provide immigration services.',
    },
    {
      question: 'Do you help with different countries, not only Canada?',
      answer: 'Yes. We assist with applications for multiple countries.',
    },
    {
      question: 'Can you help if my case is complicated?',
      answer:
        'Yes. We handle both simple and complex immigration situations.',
    },
    {
      question: 'Do you guarantee visa approval?',
      answer:
        'No. No consultant can guarantee approval, but we prepare your application carefully.',
    },
    {
      question: 'How can I start my application?',
      answer: 'Simply book a consultation and submit your initial details.',
    },
  ];

  protected get filteredServices(): ServiceItem[] {
    const query = this.serviceSearch.trim().toLowerCase();

    return this.services.filter((service) => {
      const matchesCategory =
        this.activeServiceCategory === 'All' ||
        service.category === this.activeServiceCategory;
      const matchesSearch =
        !query ||
        [
          service.title,
          service.category,
          service.description,
          ...service.tags,
        ]
          .join(' ')
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesSearch;
    });
  }

  protected get crsScore(): number {
    return (
      this.crs.age +
      this.crs.education +
      this.crs.language +
      this.crs.foreignWork +
      this.crs.canadianEducation +
      (this.crs.pnp ? 600 : 0) +
      (this.crs.sibling ? 15 : 0)
    );
  }

  protected get crsSummary(): string {
    if (this.crsScore >= 500) {
      return this.t(
        'calculator.summaryStrong',
        'Strong estimated score. Book a consultation to confirm eligibility and supporting documents.',
      );
    }

    if (this.crsScore >= 430) {
      return this.t(
        'calculator.summaryCompetitive',
        'Competitive profile. A pathway review can identify ways to improve score or add a nomination.',
      );
    }

    return this.t(
      'calculator.summaryPlanning',
      'Your profile may benefit from study, work, language, or PNP planning before entering a pool.',
    );
  }

  protected get assessmentRecommendation(): string {
    const destination = this.assessment.destination;
    const timeline = this.assessment.timeline;

    if (this.assessment.goal === 'Study') {
      return this.interpolate(
        this.t(
          'assessment.recommendationStudy',
          'Start with school and study permit planning for {{destination}}, then map work and PR options for your {{timeline}} timeline.',
        ),
        { destination, timeline },
      );
    }

    if (this.assessment.goal === 'Family') {
      return this.interpolate(
        this.t(
          'assessment.recommendationFamily',
          'Review sponsorship or visitor options for {{destination}}, then confirm documents and relationship evidence.',
        ),
        { destination, timeline },
      );
    }

    if (this.assessment.goal === 'Work') {
      return this.interpolate(
        this.t(
          'assessment.recommendationWork',
          'Compare open and employer-specific work options for {{destination}}, then assess long-term residence pathways.',
        ),
        { destination, timeline },
      );
    }

    return this.interpolate(
      this.t(
        'assessment.recommendationPermanentResidence',
        'Begin with a permanent residence eligibility review for {{destination}}, including CRS, PNP, and family factors.',
      ),
      { destination, timeline },
    );
  }

  protected get searchResults(): Array<{ label: string; source: string; detail: string }> {
    const query = this.siteSearch.trim().toLowerCase();

    if (!query) {
      return [];
    }

    const serviceResults = this.services
      .filter((service) =>
        [service.title, service.description, service.category, ...service.tags]
          .join(' ')
          .toLowerCase()
          .includes(query),
      )
      .map((service) => ({
        label: service.title,
        source: service.category,
        detail: service.description,
      }));

    const faqResults = this.faqs
      .filter((faq) =>
        [faq.question, faq.answer].join(' ').toLowerCase().includes(query),
      )
      .map((faq) => ({
        label: faq.question,
        source: this.t('search.faqSource', 'FAQ'),
        detail: faq.answer,
      }));

    return [...serviceResults, ...faqResults].slice(0, 6);
  }

  protected setServiceCategory(category: string): void {
    this.activeServiceCategory = category;
  }

  protected openBooking(goal = 'Study Permit'): void {
    this.contactForm.goal = goal;
    this.bookingSubmitted = false;
    this.showBooking = true;
  }

  protected closeBooking(): void {
    this.showBooking = false;
  }

  protected submitBooking(): void {
    this.bookingSubmitted = true;
  }

  protected togglePortal(): void {
    this.showPortal = !this.showPortal;
  }

  async ngOnInit(): Promise<void> {
    const content = await this.sanityContent.loadSiteContent();

    if (content) {
      this.applySiteContent(content);
      this.changeDetector.detectChanges();
    }
  }

  ngAfterViewInit(): void {
    this.prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.syncScrollState();
  }

  protected t(key: string, fallback: string): string {
    return this.siteText[key] || fallback;
  }

  private interpolate(template: string, values: Record<string, string>): string {
    return Object.entries(values).reduce(
      (text, [key, value]) => text.replaceAll(`{{${key}}}`, value),
      template,
    );
  }

  private applySiteContent(content: SiteContent): void {
    this.siteText = Object.fromEntries(
      (content.strings ?? [])
        .filter((entry) => entry.key && entry.value)
        .map((entry) => [entry.key, entry.value]),
    );

    this.phoneDisplay = content.contact?.phoneDisplay || this.phoneDisplay;
    this.phoneHref = content.contact?.phoneHref || this.phoneHref;
    this.googleReviewUrl = content.contact?.googleReviewUrl || this.googleReviewUrl;
    this.facebookUrl = content.contact?.facebookUrl || this.facebookUrl;
    this.whatsappUrl = content.contact?.whatsappUrl || this.whatsappUrl;
    this.logoUrl = content.assets?.logoUrl || this.logoUrl;
    this.credentialImage = content.assets?.credentialImage || this.credentialImage;
    this.contactImage = content.assets?.contactImage || this.contactImage;

    this.navItems = content.navItems?.length ? content.navItems : this.navItems;
    this.serviceCategories = content.serviceCategories?.length
      ? content.serviceCategories
      : this.serviceCategories;
    this.assessmentGoals = content.formOptions?.assessmentGoals?.length
      ? content.formOptions.assessmentGoals
      : this.assessmentGoals;
    this.assessmentDestinations = content.formOptions?.assessmentDestinations?.length
      ? content.formOptions.assessmentDestinations
      : this.assessmentDestinations;
    this.assessmentStatuses = content.formOptions?.assessmentStatuses?.length
      ? content.formOptions.assessmentStatuses
      : this.assessmentStatuses;
    this.assessmentTimelines = content.formOptions?.assessmentTimelines?.length
      ? content.formOptions.assessmentTimelines
      : this.assessmentTimelines;
    this.educationScores = content.formOptions?.educationScores?.length
      ? content.formOptions.educationScores
      : this.educationScores;
    this.syncSelectDefaults();
    this.services = content.services?.length ? content.services : this.services;
    this.whyItems = content.whyItems?.length ? content.whyItems : this.whyItems;
    this.fees = content.fees?.length ? content.fees : this.fees;
    this.insights = content.insights?.length ? content.insights : this.insights;
    this.pathways = content.pathways?.length ? content.pathways : this.pathways;
    this.workProcess = content.workProcess?.length ? content.workProcess : this.workProcess;
    this.consultants = content.consultants?.length ? content.consultants : this.consultants;
    this.reviews = content.reviews?.length ? content.reviews : this.reviews;
    this.faqs = content.faqs?.length ? content.faqs : this.faqs;
  }

  private syncSelectDefaults(): void {
    if (!this.assessmentGoals.includes(this.assessment.goal)) {
      this.assessment.goal = this.assessmentGoals[0] ?? this.assessment.goal;
    }

    if (!this.assessmentDestinations.includes(this.assessment.destination)) {
      this.assessment.destination = this.assessmentDestinations[0] ?? this.assessment.destination;
    }

    if (!this.assessmentStatuses.includes(this.assessment.status)) {
      this.assessment.status = this.assessmentStatuses[0] ?? this.assessment.status;
    }

    if (!this.assessmentTimelines.includes(this.assessment.timeline)) {
      this.assessment.timeline = this.assessmentTimelines[0] ?? this.assessment.timeline;
    }

    if (!this.educationScores.some((option) => option.value === this.crs.education)) {
      this.crs.education = this.educationScores[0]?.value ?? this.crs.education;
    }
  }

  @HostListener('window:scroll')
  protected onWindowScroll(): void {
    this.syncScrollState();
  }

  private syncScrollState(): void {
    const scrollY = typeof window === 'undefined' ? 0 : window.scrollY;

    this.isHeaderCompact = scrollY > 48;

    if (this.prefersReducedMotion) {
      this.heroParallax = 0;
      this.heroCopyParallax = 0;
      this.heroProofParallax = 0;
      return;
    }

    const heroRange = Math.min(scrollY, 680);
    this.heroParallax = Math.round(heroRange * 0.16);
    this.heroCopyParallax = Math.round(heroRange * 0.045);
    this.heroProofParallax = Math.round(heroRange * 0.07);
  }
}
