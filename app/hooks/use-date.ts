import dayjs, { type ConfigType } from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import localizedFormat from 'dayjs/plugin/localizedFormat';

dayjs.extend(relativeTime);
dayjs.extend(localizedFormat);

const FALLBACK = '—';

interface UseDateReturn {
  formatDate: (value?: ConfigType | null) => string;
  formatDateTime: (value?: ConfigType | null) => string;
  formatTime: (value?: ConfigType | null) => string;
  formatRelativeDate: (value?: ConfigType | null) => string;
  isValidDate: (value?: ConfigType | null) => boolean;
}

export function useDate(): UseDateReturn {
  const isValidDate = (value?: ConfigType | null): boolean =>
    value != null && dayjs(value).isValid();

  const formatDate = (value?: ConfigType | null): string => {
    if (!isValidDate(value)) return FALLBACK;

    return dayjs(value).format('LL');
  };

  const formatDateTime = (value?: ConfigType | null): string => {
    if (!isValidDate(value)) return FALLBACK;

    return dayjs(value).format('LLL');
  };

  const formatTime = (value?: ConfigType | null): string => {
    if (!isValidDate(value)) return FALLBACK;

    return dayjs(value).format('LT');
  };

  const formatRelativeDate = (value?: ConfigType | null): string => {
    if (!isValidDate(value)) return FALLBACK;

    return dayjs(value).fromNow();
  };

  return {
    formatDate,
    formatDateTime,
    formatTime,
    formatRelativeDate,
    isValidDate,
  };
}
