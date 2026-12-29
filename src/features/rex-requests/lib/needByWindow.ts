import dayjs from 'dayjs';
import type { NeedBy } from '~/features/rex-requests/config/needBy';

const NEED_BY_WINDOW_DAYS: Record<NeedBy, number | null> = {
  asap: 3,
  this_week: 7,
  this_month: 30,
  no_rush: null,
};

export function isNeedByCurrent(needBy: NeedBy, createdAt: string): boolean {
  const windowDays = NEED_BY_WINDOW_DAYS[needBy];
  if (windowDays == null) return true;
  return dayjs().isBefore(dayjs(createdAt).add(windowDays, 'day'));
}
