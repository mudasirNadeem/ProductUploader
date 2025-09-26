import { type Metadata } from 'next';
import { redirect } from 'next/navigation';

import { Routes } from '@/constants/routes';
import { createTitle } from '@/lib/utils';

export const metadata: Metadata = {
  title: createTitle('Contacts')
};

export default function ContactsPage(): never {
  // Contacts functionality has been removed, redirect to home
  redirect(Routes.Home);
}
