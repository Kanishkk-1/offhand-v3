import { Band, Bands, Hd, List, Page, Phead } from '@/components/blocks';
import { Hours } from '@/components/parts/hours';
import { calcTrades } from '@/lib/trades';

export const metadata = {
  title: 'Paperwork hours calculator',
  description: 'Pick your industry, tick the paperwork you handle, set your own numbers and see the hours a year you could get back.',
};

export default function CalculatorPage() {
  return (
    <Page>
      <Phead h="How many hours is paperwork <mark>eating?</mark>" p="Pick your industry. Its paperwork is already listed. Tick what you handle, set your own numbers and see the hours you could get back." />
      <Bands>
        <Band bg="sky" tab="Hours calculator"><Hours trades={calcTrades()} /></Band>
        <Band bg="white" tab="How the sum works"><div className="cols">
          <div>
            <Hd h="No tricks <em>in the sum.</em>" />
            <p>Documents a week, times minutes each, times 52 weeks. From that we take away the time to look over each draft, because a person still does that part. What is left is the time you could get back.</p>
            <p style={{ marginTop: 14 }}>A working week is 40 hours.</p>
          </div>
          <div>
            <Hd h="What it leaves <mark>out</mark>" />
            <List kind="x-list" items={['Time spent fixing mistakes afterwards', 'Quotes that went out too late to win', 'Bills paid twice, or paid when they shouldn’t have been']} />
            <p style={{ marginTop: 18 }}>Those are real, but they are different in every business, so we don’t put a number on them.</p>
          </div>
        </div></Band>
      </Bands>
    </Page>
  );
}
