import { useEffect, useState } from 'react';

const VISITOR_CACHE_KEY = 'portfolio-visitor-weather-v1';
const DEHRADUN_CACHE_KEY = 'portfolio-dehradun-weather-v1';
const TOGGLE_KEY = 'portfolio-weather-personalized';
const CACHE_TTL = 10 * 60 * 1000; // 10 minutes
const FALLBACK_LOCATION = { latitude: 28.6139, longitude: 77.209, city: 'New Delhi' };
const DEHRADUN_LOCATION = { latitude: 30.3165, longitude: 78.0322 };

// Maps Open-Meteo WMO weather codes -> simple effect conditions
export function mapWeatherCode(code = 0) {
  if (code === 0) return 'clear';
  if (code <= 2) return 'partly';
  if (code === 3) return 'overcast';
  if (code === 45 || code === 48) return 'fog';
  if ([51, 53, 55, 56, 57].includes(code)) return 'drizzle';
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'rain';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snow';
  if ([95, 96, 99].includes(code)) return 'thunder';
  return 'partly';
}

function readCache(key) {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || Date.now() - data.fetchedAt > CACHE_TTL) return null;
    return data;
  } catch {
    return null;
  }
}

function writeCache(key, data) {
  try {
    sessionStorage.setItem(key, JSON.stringify(data));
  } catch {
    // storage unavailable (private mode etc.) — weather just won't be cached
  }
}

function readToggle() {
  try {
    const raw = sessionStorage.getItem(TOGGLE_KEY);
    return raw === null ? false : raw === '1';
  } catch {
    return false;
  }
}

function writeToggle(on) {
  try {
    sessionStorage.setItem(TOGGLE_KEY, on ? '1' : '0');
  } catch {
    // ignore
  }
}

// Requests precise GPS coordinates — only call on explicit user action
function requestPrecisePosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error('unsupported'));
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        resolve({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          source: 'gps',
        }),
      (err) => reject(err),
      { timeout: 10000, maximumAge: 5 * 60 * 1000, enableHighAccuracy: true }
    );
  });
}

async function getLocationByIp() {
  try {
    const res = await fetch('https://ipwho.is/', {
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (
      data.success &&
      typeof data.latitude === 'number' &&
      typeof data.longitude === 'number'
    ) {
      return {
        latitude: data.latitude,
        longitude: data.longitude,
        city: data.city || '',
        source: 'ip',
      };
    }
  } catch {
    // ignore — fall through to default
  }
  return null;
}

async function fetchOpenMeteo(coords) {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}` +
    `&longitude=${coords.longitude}&current=weather_code,is_day,temperature_2m&timezone=auto`;
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error('Open-Meteo request failed');
  const json = await res.json();
  const current = json.current || {};
  return {
    condition: mapWeatherCode(current.weather_code),
    weatherCode: current.weather_code ?? 0,
    isDay: current.is_day === 1,
    temperature: typeof current.temperature_2m === 'number' ? current.temperature_2m : null,
    city: coords.city || '',
    source: coords.source || 'ip',
    fetchedAt: Date.now(),
  };
}

export function useVisitorWeather() {
  const [visitorWeather, setVisitorWeather] = useState(() => readCache(VISITOR_CACHE_KEY));
  const [dehradunWeather, setDehradunWeather] = useState(() => readCache(DEHRADUN_CACHE_KEY));
  const [weatherOn, setWeatherOn] = useState(() => readToggle());
  const [isLoading, setIsLoading] = useState(() => !readCache(VISITOR_CACHE_KEY));
  const [isLocating, setIsLocating] = useState(false);

  const loadDehradun = async () => {
    const cached = readCache(DEHRADUN_CACHE_KEY);
    if (cached) {
      setDehradunWeather(cached);
      return;
    }
    try {
      const data = await fetchOpenMeteo({
        ...DEHRADUN_LOCATION,
        city: '',
        source: 'dehradun',
      });
      writeCache(DEHRADUN_CACHE_KEY, data);
      setDehradunWeather(data);
    } catch {
      // keep whatever we have
    }
  };

  // On mount: if toggle is ON, auto-request GPS permission.
  // If toggle is OFF, use cached/IP visitor weather but display Dehradun.
  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        // Always preload Dehradun as fallback
        loadDehradun();

        if (readToggle()) {
          // Toggle ON: auto-request GPS permission (shows prompt on first load)
          try {
            const coords = await requestPrecisePosition();
            if (!cancelled) {
              const data = await fetchOpenMeteo(coords);
              writeCache(VISITOR_CACHE_KEY, data);
              setVisitorWeather(data);
              setIsLoading(false);
            }
          } catch {
            // GPS denied or failed — fallback to IP
            const cached = readCache(VISITOR_CACHE_KEY);
            if (cached) {
              if (!cancelled) {
                setVisitorWeather(cached);
                setIsLoading(false);
              }
            } else {
              const location = (await getLocationByIp()) || {
                ...FALLBACK_LOCATION,
                source: 'fallback',
              };
              const data = await fetchOpenMeteo(location);
              writeCache(VISITOR_CACHE_KEY, data);
              if (!cancelled) {
                setVisitorWeather(data);
                setIsLoading(false);
              }
            }
          }
        } else {
          // Toggle OFF: use cached visitor weather or IP fallback (but display Dehradun)
          const cached = readCache(VISITOR_CACHE_KEY);
          if (cached) {
            if (!cancelled) {
              setVisitorWeather(cached);
              setIsLoading(false);
            }
          } else {
            const location = (await getLocationByIp()) || {
              ...FALLBACK_LOCATION,
              source: 'fallback',
            };
            const data = await fetchOpenMeteo(location);
            writeCache(VISITOR_CACHE_KEY, data);
            if (!cancelled) {
              setVisitorWeather(data);
              setIsLoading(false);
            }
          }
        }
      } catch {
        if (!cancelled) setIsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setPersonalized = (on) => {
    setWeatherOn(on);
    writeToggle(on);
    if (!on) {
      loadDehradun();
    } else {
      // When toggling ON, auto-request GPS permission
      (async () => {
        try {
          const coords = await requestPrecisePosition();
          const data = await fetchOpenMeteo(coords);
          writeCache(VISITOR_CACHE_KEY, data);
          setVisitorWeather(data);
        } catch {
          // GPS failed — fallback to IP or cached weather
          const cached = readCache(VISITOR_CACHE_KEY);
          if (cached) {
            setVisitorWeather(cached);
          } else {
            const location = (await getLocationByIp()) || {
              ...FALLBACK_LOCATION,
              source: 'fallback',
            };
            const data = await fetchOpenMeteo(location);
            writeCache(VISITOR_CACHE_KEY, data);
            setVisitorWeather(data);
          }
        }
      })();
    }
  };

  // Opt-in precise GPS: called only when the visitor clicks the locate button.
  const locatePrecise = async () => {
    if (isLocating || !navigator.geolocation) return;
    setIsLocating(true);
    try {
      const coords = await requestPrecisePosition();
      const data = await fetchOpenMeteo(coords);
      writeCache(VISITOR_CACHE_KEY, data);
      setVisitorWeather(data);
    } catch {
      // user denied or timed out — keep the IP-based weather as-is
    } finally {
      setIsLocating(false);
    }
  };

  // Fall back to visitor weather while Dehradun data is still loading
  const weather = weatherOn ? visitorWeather : dehradunWeather || visitorWeather;

  return { weather, weatherOn, setPersonalized, isLoading, isLocating, locatePrecise };
}
