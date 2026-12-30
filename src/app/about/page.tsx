import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatedButton } from '@/app/components/AnimatedButton';
import { getAssetPath } from '@/app/utils/paths';
import { shareDetails } from '@/app/utils/share';

const description =
  'About Alex Labuda, Data Scientist, Marketing Science, at Butler/Till: work experience, skills, education and resume';

export const metadata: Metadata = {
  title: 'About Me | Alex Labuda',
  description,
  openGraph: shareDetails({ title: 'About Me | Alex Labuda', description, path: '/about' }),
};

// Grouped as on the resume (public/documents/resume.pdf). Update both together.
const skillGroups = [
  {
    name: 'Measurement',
    skills: 'Bayesian marketing mix modeling (PyMC), incrementality testing, lift studies, causal inference, multi-touch attribution, forecasting, segmentation',
  },
  {
    name: 'Healthcare data',
    skills: 'Crossix, Experian, HCP (healthcare professional), audience and demographic data',
  },
  {
    name: 'Channels',
    skills: 'Linear TV, CTV/OTT, online video, paid search, paid social, display, email, point of care, EHR (electronic health records), field rep calls',
  },
  {
    name: 'Data and engineering',
    skills: 'SQL, Snowflake, Python, R, Google Cloud, GA4, MLflow, Quarto, GitHub',
  },
  {
    name: 'Reporting',
    skills: 'Tableau, executive readouts, client presentations',
  },
  {
    name: 'AI',
    skills: 'LLM pipelines, Claude Code agent workflows',
  },
];

// Work history is also on the resume. Update both together.
const jobs = [
  {
    title: 'Data Scientist II, Marketing Science',
    company: 'Butler/Till',
    dates: 'May 2025 – Present',
    points: [
      "Lead Bayesian marketing mix modeling in PyMC for client brands, measuring 10+ channels, from linear TV and streaming to point of care and field rep calls, against patient and prescriber outcomes.",
      "Led a 6-month rebuild of the agency's modeling workflow into modular Python pipelines on Snowflake and MLflow. The team has since built 18+ models on it, 6 of them led by me.",
      "Created the agency's Halo MMM service, which uses causal discovery to measure how channels affect one another.",
      "Calibrate model results with matched-market lift studies, and set priors from real-world limits so budget recommendations stay realistic.",
      "Own measurement methodology for the team, present results to clients, and mentor data scientists.",
    ],
  },
  {
    title: 'Senior Data Scientist',
    company: 'Zion & Zion',
    dates: 'Dec 2024 – Mar 2025',
    points: [
      "Created event-driven pipelines, classifying thousands of call transcripts each week for a national closet remodeling brand using Vertex AI and LLMs.",
      "Developed an advanced unsupervised learning pipeline for a multi-billion-dollar sports streaming brand to power CDPs, marketing campaigns, and personalization strategies, from feature engineering to continuous training and deployment.",
      "Mentored junior team members in Python, R, Google Cloud, machine learning operations and cloud-based deployment strategies.",
      "Led internal coding workshops to build team data analytics capabilities and foster a culture of learning.",
    ],
  },
  {
    title: 'Data Scientist',
    company: 'Zion & Zion',
    dates: 'Jan 2022 – Dec 2024',
    points: [
      "Built and deployed predictive models on Vertex AI with automated monitoring, training and deployment.",
      "Built and maintained interactive Tableau dashboards, surfacing real-time KPIs for stakeholders.",
      "Built multi-touch attribution models using GA4 data to analyze marketing impact across customer journeys.",
      "Automated weekly email delivery of hundreds of Tableau reports, saving thousands of hours annually.",
      "Executed time-series forecasting, Media Mix Modeling, customer segmentation, and ad-hoc statistical analyses to support marketing and strategic planning.",
      "Authored internal and external whitepapers and blogs to share methodologies and thought leadership in applied data science.",
    ],
  },
];

const education = [
  {
    title: 'Bachelor of Science, Data Analytics and Finance (double major)',
    place: 'SUNY New Paltz',
    dates: '2019 – 2021',
    details: 'Grade: 3.97. Analytics teaching assistant and tutor.',
  },
  {
    title: 'Associate of Arts and Sciences, Liberal Arts and Sciences',
    place: 'SUNY Orange',
    dates: '2010 – 2012',
    details: '2011 Political Club treasurer.',
  },
];

const certifications = [
  { name: 'Introduction to LangGraph', issuer: 'LangChain', skills: 'Large language models, LLMOps' },
  { name: 'Introduction to LangSmith', issuer: 'LangChain', skills: 'LLMOps' },
  { name: 'DeepLearning.AI TensorFlow Developer', issuer: 'Coursera', skills: 'CNN, NLP, time series forecasting' },
  { name: 'Data Science for Business', issuer: 'Business Science', skills: 'Machine learning, cluster analysis, R' },
];

export default function AboutPage() {
  return (
    <div className="page-width py-12 sm:py-16">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_16rem] md:gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20">
        <div>
          <h1 className="text-title">About me</h1>
          <div className="mt-6 max-w-2xl space-y-5 leading-relaxed">
            <p className="text-xl leading-relaxed">
              I&apos;m a data scientist on the marketing science side of Butler/Till, an agency, where
              I measure healthcare marketing. I use Bayesian marketing mix modeling, incrementality
              testing and causal inference to connect media spend to patient and prescriber outcomes. I
              have 10+ years of quantitative modeling experience, starting with options trading.
            </p>
            <p>
              I also built the team&apos;s marketing mix modeling pipeline and project process. Before
              that, I spent three years at Zion &amp; Zion building attribution, segmentation and
              forecasting models, and deploying machine learning pipelines on Google Cloud.
            </p>
            <p>
              When I&apos;m not building models or wrangling data, I enjoy mentoring junior data
              scientists and sharing knowledge through internal workshops and technical blog posts.
              Outside of work, you&apos;ll find me on the golf course or exploring trails in the
              Shawangunk Mountain ridge on my weekend runs.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <AnimatedButton
              href={getAssetPath('/documents/resume.pdf')}
              text="Download my resume (PDF)"
              download="Alex_Labuda_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            />
            <Link href="/contact" className="text-link">
              Get in touch
            </Link>
          </div>
        </div>
        <Image
          src={getAssetPath('/images/alex-labuda-portrait.jpg')}
          alt="Alex Labuda standing with arms crossed"
          width={1000}
          height={1058}
          priority
          className="order-first aspect-[4/5] w-48 rounded object-cover md:order-none md:w-full"
        />
      </div>

      <section aria-labelledby="experience-heading" className="mt-16 sm:mt-20">
        <h2 id="experience-heading" className="text-heading">
          Work experience
        </h2>
        <ol className="mt-8 divide-y divide-rule border-y border-rule">
          {jobs.map(({ title, company, dates, points }) => (
            <li key={title} className="grid gap-4 py-8 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-12">
              <div>
                <h3 className="text-subheading">{title}</h3>
                <p className="mt-1 font-semibold text-primary-600">{company}</p>
                <p className="text-base text-muted">{dates}</p>
              </div>
              <ul className="max-w-2xl list-disc space-y-3 pl-5 leading-relaxed marker:text-muted">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
          <li className="grid gap-4 py-8 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-12">
            <div>
              <h3 className="text-subheading">Derivatives Trader</h3>
              <p className="mt-1 font-semibold text-primary-600">Self-employed</p>
              <p className="text-base text-muted">Jan 2015 – Oct 2020</p>
            </div>
            <p className="max-w-2xl leading-relaxed">
              Designed and backtested quantitative options strategies, modeling pricing, volatility and
              Greeks to guide trades.
            </p>
          </li>
        </ol>
      </section>

      <section aria-labelledby="skills-heading" className="mt-16 sm:mt-20">
        <h2 id="skills-heading" className="text-heading">
          Skills
        </h2>
        <dl className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(({ name, skills }) => (
            <div key={name}>
              <dt className="font-serif text-subheading">{name}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{skills}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-16 grid gap-16 border-t border-rule pt-12 md:grid-cols-2 md:gap-12 lg:gap-20">
        <section aria-labelledby="education-heading">
          <h2 id="education-heading" className="text-heading">
            Education
          </h2>
          <ul className="mt-6 space-y-6">
            {education.map(({ title, place, dates, details }) => (
              <li key={title}>
                <h3 className="font-sans font-semibold leading-snug">{title}</h3>
                <p className="mt-1 text-base">
                  {place}, {dates}
                </p>
                <p className="text-base text-muted">{details}</p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="certifications-heading">
          <h2 id="certifications-heading" className="text-heading">
            Certifications
          </h2>
          <ul className="mt-6 space-y-6">
            {certifications.map(({ name, issuer, skills }) => (
              <li key={name}>
                <h3 className="font-sans font-semibold leading-snug">{name}</h3>
                <p className="mt-1 text-base">{issuer}</p>
                <p className="text-base text-muted">{skills}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
