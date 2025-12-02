import { format, formatDistanceToNow, isToday, isYesterday } from 'date-fns';

export const formatVideoDate = (date) => {
  if (!date) return '';
  const dateObj = new Date(date);
  if (isToday(dateObj)) {
    return 'Today';
  }
  if (isYesterday(dateObj)) {
    return 'Yesterday';
  }
  return format(dateObj, 'MMM d, yyyy');
};

export const formatTimeAgo = (date) => {
  if (!date) return '';
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

export const formatFullDate = (date) => {
  if (!date) return '';
  return format(new Date(date), 'MMMM d, yyyy \'at\' h:mm a');
};

export const formatShortDate = (date) => {
  if (!date) return '';
  return format(new Date(date), 'MMM d');
};

export const formatDuration = (seconds) => {
  if (!seconds || seconds === 0) return '0:00';
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${mins}:${String(secs).padStart(2, '0')}`;
};
