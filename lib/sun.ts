// Sunrise and sunset at home, worked out from the date and where Udupi is,
// so the page never asks another service. NOAA's approximation, good to about
// a minute, which is far closer than "in about two hours" needs.

const UDUPI = { lat: 13.34, lon: 74.75 };
const RAD = Math.PI / 180;

// The sun's centre 0.833° below the horizon: its radius plus refraction.
const ZENITH = 90.833;

// Sunrise and sunset, as Dates, for the UTC day that contains `day`. Udupi
// is UTC+5:30, so its whole daylight falls inside one UTC day.
export function sunTimes(day: Date, { lat, lon } = UDUPI) {
  const start = Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate());
  const dayOfYear = Math.floor((start - Date.UTC(day.getUTCFullYear(), 0, 0)) / 86_400_000);
  const g = ((2 * Math.PI) / 365) * (dayOfYear - 1);
  const equationOfTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(g) -
      0.032077 * Math.sin(g) -
      0.014615 * Math.cos(2 * g) -
      0.040849 * Math.sin(2 * g));
  const declination =
    0.006918 -
    0.399912 * Math.cos(g) +
    0.070257 * Math.sin(g) -
    0.006758 * Math.cos(2 * g) +
    0.000907 * Math.sin(2 * g) -
    0.002697 * Math.cos(3 * g) +
    0.00148 * Math.sin(3 * g);
  const hourAngle =
    Math.acos(
      Math.cos(ZENITH * RAD) / (Math.cos(lat * RAD) * Math.cos(declination)) -
        Math.tan(lat * RAD) * Math.tan(declination),
    ) / RAD;
  const at = (minutes: number) => new Date(start + minutes * 60_000);
  return {
    rise: at(720 - 4 * (lon + hourAngle) - equationOfTime),
    set: at(720 - 4 * (lon - hourAngle) - equationOfTime),
  };
}

const span = (ms: number) => {
  const minutes = Math.round(ms / 60_000);
  if (minutes < 55) return `${Math.max(5, Math.round(minutes / 5) * 5)} minutes`;
  const hours = Math.round(minutes / 60);
  return hours === 1 ? "an hour" : `${hours} hours`;
};

// What the sky is doing over Udupi, in a few words. Udupi is on the west
// coast, so the sun sets over the Arabian Sea.
export function sky(now: Date) {
  const today = sunTimes(now);
  const t = now.getTime();
  const rise = today.rise.getTime();
  const set = today.set.getTime();
  const tenMinutes = 10 * 60_000;

  if (t < rise - tenMinutes) return `sunrise in ${span(rise - t)}`;
  if (t <= rise + tenMinutes) return "the sun is coming up";
  if (t < set - tenMinutes) return `sunset over the sea in ${span(set - t)}`;
  if (t <= set + tenMinutes) return "the sun is setting over the sea";
  // Late in the evening it's the next sunrise that matters.
  if (t - set < 5 * 3_600_000) return `the sun set over the sea ${span(t - set)} ago`;
  const tomorrow = sunTimes(new Date(t + 86_400_000));
  return `sunrise in ${span(tomorrow.rise.getTime() - t)}`;
}
