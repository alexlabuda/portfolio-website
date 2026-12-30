import type { Metadata } from 'next';
import { CallExample } from '@/app/components/case-study/CallExample';
import { CaseStudyLayout } from '@/app/components/case-study/CaseStudyLayout';
import { Figure } from '@/app/components/case-study/Figure';
import { Rows } from '@/app/components/case-study/Rows';
import { Steps } from '@/app/components/case-study/Steps';
import { shareCaseStudy } from '@/app/utils/share';

export const metadata: Metadata = {
  title: 'Event-Driven Call Transcript Classification Pipeline with Vertex AI and Gemini | Alex Labuda',
  description: 'Case study on building an event-driven machine learning pipeline using Google Cloud Platform, Vertex AI and Gemini for real-time call transcript analysis for a custom closet company',
  keywords: 'Event-Driven Architecture, Machine Learning Pipeline, Vertex AI, Gemini, Call Transcript Analysis, MLOps, Python, GCP, Google Cloud Platform',
  openGraph: shareCaseStudy('/projects/event-driven-ml-pipeline', {
    file: 'call-transcripts',
    alt: 'Classifying sales calls as they arrive, in four steps: call tracking system, BigQuery, classification, customer data platform.',
  }),
};

const sections = [
  {
    id: 'result',
    title: 'Result',
    content: (
      <>
        <p>
          The pipeline classifies thousands of call transcripts a week, reducing manual processing
          that varied from person to person and location to location. Each call is tagged with
          product interest, purchase intent and appointment details.
        </p>
        <p>
          That data feeds the client&apos;s customer data platform, where it was designed to improve
          three things. These are projections and targets, not measured results.
        </p>
        <Rows
          rows={[
            {
              term: 'Email engagement',
              detail: 'Projected increase in opens and clicks, from campaigns based on what callers asked about.',
            },
            {
              term: 'Appointments',
              detail: 'Targeted improvement in website-to-appointment conversion, from follow-up matched to intent.',
            },
            {
              term: 'Missed sales',
              detail: 'Expected reduction, from automatic follow-up when a high-intent call ends without an appointment.',
            },
          ]}
        />
      </>
    ),
  },
  {
    id: 'problem',
    title: 'Problem',
    content: (
      <>
        <p>
          The client takes a high volume of sales calls, and had trouble learning from them or
          acting on them:
        </p>
        <ul className="list-disc space-y-2 pl-5 marker:text-muted">
          <li>Representatives reported calls differently from one location to the next.</li>
          <li>There was no automated way to learn from the conversations.</li>
          <li>Manual follow-up missed sales opportunities.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'approach',
    title: 'Approach',
    content: (
      <>
        <p>
          I designed a pipeline on Google Cloud that starts when a new transcript arrives, instead of
          waiting for a scheduled batch.
        </p>
        <Figure
          title="A finished call becomes a customer profile update"
          caption="Pub/Sub messages trigger the pipeline as transcripts arrive from the call tracking platform."
        >
          <Steps
            steps={[
              { title: 'Call tracking system', detail: 'Sends transcripts in real time' },
              { title: 'BigQuery', detail: 'Stores the transcripts' },
              { title: 'Classification', detail: 'Vertex AI and Gemini' },
              { title: 'Customer data platform', detail: 'Updates customer profiles' },
            ]}
          />
        </Figure>
        <p>
          Real calls are messy, so transcripts are first cleaned and standardized. Four
          classification steps, each with its own prompt, then label the call. When the model answers
          with something outside the allowed categories, fuzzy matching maps it to the closest valid
          one.
        </p>
        <p>
          Transcripts contain personal information, so the design had to meet GDPR and CCPA
          requirements. Services sign in through restricted accounts, and API credentials are kept in
          Secret Manager.
        </p>
      </>
    ),
  },
  {
    id: 'decisions',
    title: 'Key decisions',
    content: (
      <Rows
        rows={[
          {
            term: 'Events over batch jobs',
            detail: 'Calls are processed with little delay, and the client avoids the compute cost of batch jobs.',
          },
          {
            term: 'Gemini over a trained classifier',
            detail:
              'In early tests, Gemini 1.5 Pro handled noisy transcripts better than traditional classification models, without training examples.',
          },
          {
            term: 'Precision over recall',
            detail:
              'Validation and fuzzy matching give up a little recall in exchange for labels the client can rely on.',
          },
          {
            term: 'Batching and caching',
            detail: 'Fewer model calls keep the cost under control as call volume grows.',
          },
        ]}
      />
    ),
  },
];

export default function EventDrivenPipelinePage() {
  return (
    <CaseStudyLayout
      href="/projects/event-driven-ml-pipeline"
      title="Classifying sales calls as they arrive"
      summary="I built a pipeline that reads call center transcripts with a large language model and turns them into data the marketing team can act on."
      facts={[
        { label: 'My role', value: 'Sole data scientist on a cross-functional team' },
        { label: 'Client', value: 'Custom closet company with stores across the US' },
        { label: 'Platform', value: 'Google Cloud: Vertex AI, BigQuery, Pub/Sub, Cloud Functions' },
        { label: 'Built with', value: 'Python, Gemini, LangChain, Kubeflow, pandas' },
      ]}
      lead={
        <Figure
          title="A conversation becomes three labels marketing can use"
          caption="Invented call and labels, not client data."
        >
          <CallExample />
        </Figure>
      }
      sections={sections}
    />
  );
}
