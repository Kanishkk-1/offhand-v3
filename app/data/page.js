import { Band, Bands, List, Page, Ph, Phead } from '@/components/blocks';
import { DATA } from '@/settings';

export const metadata = {
  title: 'Your documents: what happens to them',
  description: 'Where files are stored, who can open them, how long they are kept and how to have them deleted. Plain answers, filled in only when they are true.',
};

export default function DataPage() {
  return (
    <Page>
      <Phead h="What happens to <mark>your documents</mark>" p="Plain answers. Each line gets filled in only when it is true." />
      <Bands>
        <Band bg="white" tab="Your documents">
          <dl className="qa">{DATA.map(({ q, need, a }) => <div key={q}><dt>{q}</dt><dd>{a || <Ph>{need}</Ph>}</dd></div>)}</dl>
          <div style={{ marginTop: 44, maxWidth: 760 }}>
            <h3>Please don’t send us</h3>
            <List kind="x-list" style={{ marginTop: 14 }} items={['Patient records, patient test results or clinical trial data', 'Complaint files or injury reports that name a person', 'Export-controlled drawings or data (ITAR, EAR). We are based in India.', 'Anything you are not allowed to share. Black it out first.']} />
          </div>
        </Band>
      </Bands>
    </Page>
  );
}
