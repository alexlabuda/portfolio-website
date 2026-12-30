import { Metadata } from 'next';
import React from 'react';
import { shareDetails } from '@/app/utils/share';

const description =
  'Get in touch with Alex Labuda, Data Scientist, Marketing Science';

export const metadata: Metadata = {
  title: 'Contact | Alex Labuda',
  description,
  openGraph: shareDetails({ title: 'Contact | Alex Labuda', description, path: '/contact' }),
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
} 