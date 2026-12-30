import type { Metadata } from 'next';
import { CaseStudyLayout } from '@/app/components/case-study/CaseStudyLayout';
import { Figure } from '@/app/components/case-study/Figure';
import { Rows } from '@/app/components/case-study/Rows';
import { Steps } from '@/app/components/case-study/Steps';

const description =
  'Case study on building customer segmentation with K-Means clustering and feature engineering for a sports streaming platform.';

export const metadata: Metadata = {
  title: 'Customer Segmentation with K-Means | Alex Labuda',
  description,
  openGraph: {
    title: 'Customer Segmentation with K-Means | Alex Labuda',
    description,
    url: 'https://www.alex-labuda.com/projects/unsupervised-learning-sports-streaming',
    images: [
      {
        url: 'https://www.alex-labuda.com/images/customer-segmentation.png',
        width: 1200,
        height: 601,
        alt: 'Illustration of K-means clustering sorting viewers into groups',
      },
    ],
    type: 'article',
  },
};

const sections = [
  {
    id: 'result',
    title: 'Result',
    content: (
      <>
        <p>
          The marketing team put the segments to work immediately for campaign targeting. Subscribers
          fall into five groups by how they watch: Super, High, Moderate, Low and Dormant.
        </p>
        <Figure
          title="Heavy viewers get offers, and dormant ones are left alone"
          caption="Segments are assigned from viewing behavior and refreshed every week."
        >
          <Rows
            rows={[
              {
                term: 'Super',
                detail: 'Retention offers, such as pausing instead of canceling, and premium feature upgrades.',
              },
              {
                term: 'Across segments',
                detail: 'Messages matched to their stage, sent through the customer data platform and email.',
              },
              {
                term: 'Dormant',
                detail: 'Kept out of re-engagement campaigns, because a reminder could prompt them to cancel.',
              },
            ]}
          />
        </Figure>
      </>
    ),
  },
  {
    id: 'problem',
    title: 'Problem',
    content: (
      <>
        <p>
          Winning new customers was getting more expensive, so keeping existing subscribers mattered
          more. The client wasn&apos;t set up to do that well:
        </p>
        <ul className="list-disc space-y-2 pl-5 marker:text-muted">
          <li>Behavior data was scattered across channels and platforms.</li>
          <li>There was no segmentation to guide lifecycle marketing.</li>
          <li>Outreach had to become more personal without adding campaign work.</li>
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
          I engineered 19+ features that describe how someone watches: total minutes, binge
          viewing, favorite sports, weekday or weekend, time of day, and live games against replays
          and highlights.
        </p>
        <p>
          Principal component analysis (PCA) reduced those features to a smaller set, and K-means
          grouped similar viewers. I chose the number of groups with the elbow method and checked how
          distinct they were with silhouette scores.
        </p>
        <Figure
          title="Six steps turn raw viewing data into segments every week"
          caption="Runs on Vertex AI Pipelines. Each run also saves the cluster profiles, the model and the metrics used to choose the number of clusters."
        >
          <Steps
            steps={[
              { title: 'Extract viewing data' },
              { title: 'Map categories' },
              { title: 'Clean viewing records' },
              { title: 'Create viewing features' },
              { title: 'Create combined features' },
              { title: 'Cluster subscribers' },
            ]}
          />
        </Figure>
        <p>
          Results go back to BigQuery, where the customer data platform and email tools pick them up.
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
            term: 'K-means over DBSCAN',
            detail:
              'K-means ran faster and gave more consistent results from run to run, though DBSCAN might have found more complex shapes.',
          },
          {
            term: 'Behavior over demographics',
            detail:
              'I left out account details such as age and location because of privacy concerns and too many distinct values.',
          },
          {
            term: 'PCA, with original features kept',
            detail:
              'PCA made the clusters more distinct but harder to interpret, so the original features are stored alongside to explain them.',
          },
          {
            term: 'Weekly refresh',
            detail: 'Often enough to stay current, without segments shifting under the marketing team.',
          },
        ]}
      />
    ),
  },
];

export default function SportsStreamingSegmentationPage() {
  return (
    <CaseStudyLayout
      title="Segmenting viewers of a sports streaming service"
      summary="I grouped subscribers by how they watch, so the marketing team could decide who to reward, who to nudge and who to leave alone."
      facts={[
        { label: 'My role', value: 'Lead data scientist on a cross-functional team' },
        { label: 'Client', value: 'Major regional sports streaming network' },
        { label: 'Platform', value: 'Google Cloud: Vertex AI, BigQuery, Cloud Storage' },
        { label: 'Built with', value: 'Python, scikit-learn, pandas, Kubeflow' },
      ]}
      sections={sections}
    />
  );
}
