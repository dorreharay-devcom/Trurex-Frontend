import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

export function formatRelativeTime(iso: string | null | undefined): string {
  if (!iso) return '';
  const date = dayjs(iso);
  return date.isValid() ? date.fromNow() : '';
}

export type CompactTime = {
  text: string;
  relative: boolean;
};

const DAYS_PER_WEEK = 7;
const WEEKS_BEFORE_DATE = 4;

function relativeLabel(text: string): CompactTime {
  return { text, relative: true };
}

function calendarLabel(then: dayjs.Dayjs): CompactTime {
  const format = then.year() === dayjs().year() ? 'MMM D' : 'MMM D, YYYY';
  return { text: then.format(format), relative: false };
}

export function compactTime(iso: string): CompactTime | null {
  const then = dayjs(iso);
  if (!then.isValid()) return null;

  const mins = Math.floor(dayjs().diff(then, 'minute'));
  if (mins < 1) return relativeLabel('now');
  if (mins < 60) return relativeLabel(`${mins}m`);

  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return relativeLabel(`${hrs}h`);

  const days = Math.floor(hrs / 24);
  if (days < DAYS_PER_WEEK) return relativeLabel(`${days}d`);

  const weeks = Math.floor(days / DAYS_PER_WEEK);
  if (weeks < WEEKS_BEFORE_DATE) return relativeLabel(`${weeks}w`);

  return calendarLabel(then);
}

export function formatCompactRelativeTime(iso: string): string {
  return compactTime(iso)?.text ?? '';
}
