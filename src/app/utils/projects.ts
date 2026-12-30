/**
 * Case studies, strongest first. Used by the homepage, /projects and the link to the next
 * project on each case study. `sketch` picks a drawing in ProjectSketch.tsx.
 */
export const projects = [
  {
    href: '/projects/media-mix-modeling-home-services',
    title: 'Media mix modeling for a home services company',
    description:
      'I measured which advertising was bringing in leads. Markets that adopted the recommendations grew leads 44% year over year, while the others stayed flat or declined.',
    tools: 'R, Robyn, Prophet',
    sketch: 'results' as const,
  },
  {
    href: '/projects/event-driven-ml-pipeline',
    title: 'Classifying sales calls as they arrive',
    description:
      'An event-driven pipeline that reads call center transcripts with Gemini and sends product interest and purchase intent to the customer data platform.',
    tools: 'Python, Vertex AI, Kubeflow, Gemini',
    sketch: 'call' as const,
  },
  {
    href: '/projects/unsupervised-learning-sports-streaming',
    title: 'Segmenting viewers of a sports streaming service',
    description:
      'A weekly pipeline that groups subscribers by how they watch, so marketing can tailor retention offers and messages.',
    tools: 'Python, scikit-learn, BigQuery, Vertex AI',
    sketch: 'viewing' as const,
  },
];

export type Project = (typeof projects)[number];
