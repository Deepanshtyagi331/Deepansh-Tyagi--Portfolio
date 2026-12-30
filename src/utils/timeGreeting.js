import { useState, useEffect } from 'react';

export function getTimePhase(date = new Date()) {
  const hour = date.getHours();

  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 21) return 'evening';
  return 'night';
}

export function getTimeGreeting(date = new Date()) {
  const phase = getTimePhase(date);
  switch (phase) {
    case 'morning':
      return 'Good Morning';
    case 'afternoon':
      return 'Good Afternoon';
    case 'evening':
      return 'Good Evening';
    case 'night':
    default:
      return 'Good Night';
  }
}

export function getVisitorTimeInfo(date = new Date()) {
  let timeZone = '';
  let localTime = '';
  let timeOfDay = 0;

  try {
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    localTime = new Intl.DateTimeFormat(undefined, {
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
    timeOfDay = date.getHours() + date.getMinutes() / 60;
  } catch {
    timeZone = '';
    localTime = '';
  }

  return {
    phase: getTimePhase(date),
    greeting: getTimeGreeting(date),
    timeZone,
    localTime,
    timeOfDay,
  };
}

export function useTimeGreeting() {
  const [info, setInfo] = useState(() => getVisitorTimeInfo());

  useEffect(() => {
    const update = () => setInfo(getVisitorTimeInfo());
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);

  return info;
}
