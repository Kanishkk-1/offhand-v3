import Link from 'next/link';
import { Band, Bands, List, Page, Phead } from '@/components/blocks';
import { StartForm } from '@/components/forms/start-form';
import { formTrades } from '@/lib/trades';
import { SITE } from '@/settings';

export const metadata = {
  title: 'Get started: tell us what lands on your desk',
  description: 'Three short steps. You get a plan, a written price and a start date back.',
};

export default function StartPage() {
  return (
    <Page>
      <Phead className="sun" h="Tell us what lands <mark>on your desk.</mark>" p="Three short steps. You get a plan, a written price and a start date back." />
      <Bands>
        <Band bg="white" tab="Get started"><div className="cols">
          <StartForm trades={formTrades()} />
          <div className="box">
            <h3>What you are agreeing to</h3>
            <List items={['Nothing yet. This asks for a plan and a price.', 'No work starts until you have both in writing', 'Running in 2 to 4 weeks once you say yes']} />
            <p style={{ marginTop: 22 }}>Rather talk first? <Link className="link" href="/book">{`Book ${SITE.call} minutes`}</Link></p>
          </div>
        </div></Band>
      </Bands>
    </Page>
  );
}
