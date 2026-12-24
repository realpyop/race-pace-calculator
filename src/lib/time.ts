export function parseTime(hours: number, minutes: number, seconds: number): number {
  return hours * 3600 + minutes * 60 + seconds;
}

export function formatDuration(totalSeconds: number): string {
  totalSeconds = Math.round(totalSeconds);
  let minutes = String(Math.floor(totalSeconds / 60));
  let seconds = String(totalSeconds % 60);

  // Padding 0
  seconds = String(seconds).padStart(2, "0");

  return `${minutes}:${seconds}`;
}
