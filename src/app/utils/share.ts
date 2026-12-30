import type { Metadata } from 'next';
import { projects } from './projects';

const site = 'https://www.alex-labuda.com';

// Card images are made by .claude/skills/case-study/scripts/share-cards.mjs
const siteCard = {
  file: 'site',
  alt: 'Alex Labuda, Data Scientist, Marketing Science, with a portrait',
};

interface ShareOptions {
  title: string;
  description: string;
  /** Page address, such as '/about'. */
  path: string;
  type?: 'website' | 'article';
  card?: { file: string; alt: string };
}

/** What apps show when a page is shared. X uses the same text and image. */
export function shareDetails({
  title,
  description,
  path,
  type = 'website',
  card = siteCard,
}: ShareOptions): Metadata['openGraph'] {
  return {
    title,
    description,
    url: `${site}${path}`,
    siteName: 'Alex Labuda',
    locale: 'en_US',
    type,
    images: [
      { url: `${site}/images/share/${card.file}.png`, width: 1200, height: 630, alt: card.alt },
    ],
  };
}

/** Share details for a case study, using its title and summary from projects.ts. */
export function shareCaseStudy(href: string, card: { file: string; alt: string }) {
  const project = projects.find((item) => item.href === href);
  if (!project) throw new Error(`${href} is not in projects.ts`);
  const { title, description } = project;
  return shareDetails({ title, description, path: href, type: 'article', card });
}
