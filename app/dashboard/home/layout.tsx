import * as React from 'react';
import { type Metadata } from 'next';

import {
  Page,
  PageBody,
  PageHeader,
  PagePrimaryBar,
  PageTitle
} from '@/components/ui/page';
import { createTitle } from '@/lib/utils';

export const metadata: Metadata = {
  title: createTitle('Home')
};

export default function HomeLayout(): React.JSX.Element {
  return (
    <Page>
      <PageHeader>
        <PagePrimaryBar>
          <PageTitle>Home</PageTitle>
        </PagePrimaryBar>
      </PageHeader>
      <PageBody>
        <div className="flex h-full items-center justify-center">
          <h1 className="text-4xl font-bold">Hello World</h1>
        </div>
      </PageBody>
    </Page>
  );
}
