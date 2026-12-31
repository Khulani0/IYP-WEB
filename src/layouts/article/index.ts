// Every article layout, by the value stored in a story's "layout" field.
import Standard from './Standard.astro';
import Feature from './Feature.astro';
import Opinion from './Opinion.astro';
import Explainer from './Explainer.astro';
import PhotoEssay from './PhotoEssay.astro';
import Qa from './Qa.astro';
import Brief from './Brief.astro';
import LongRead from './LongRead.astro';
import ProfileInterview from './ProfileInterview.astro';
import Timeline from './Timeline.astro';
import ByTheNumbers from './ByTheNumbers.astro';
import EditorsLetter from './EditorsLetter.astro';
import ListGuide from './ListGuide.astro';
import VisualStory from './VisualStory.astro';
import ReportUpdate from './ReportUpdate.astro';
import Announcement from './Announcement.astro';

export const LAYOUT_COMPONENTS = {
  standard: Standard, feature: Feature, opinion: Opinion, explainer: Explainer, 'photo-essay': PhotoEssay, qa: Qa, brief: Brief,
  'long-read': LongRead, 'profile-interview': ProfileInterview, timeline: Timeline, 'by-the-numbers': ByTheNumbers, 'editors-letter': EditorsLetter,
  'list-guide': ListGuide, 'visual-story': VisualStory, 'report-update': ReportUpdate, announcement: Announcement,
} as const;
