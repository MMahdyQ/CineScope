export function formatRuntime(time: number) {
  if (time === 0) return "";

  const hour = Math.floor(time / 60);
  const minute = time % 60;

  if (!minute) return `${hour}h`;
  if (!hour) return `${minute}m`;

  return `${hour}h ${minute}m`;
}
