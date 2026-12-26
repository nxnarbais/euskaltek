export const schedule = [
  [],
  ...Array.from({ length: 5 }, () => [
    [9, 12],
    [14, 19],
  ]),
  [
    [9, 12],
    [14, 18],
  ],
];
const clock = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Paris",
  dateStyle: "short",
  timeStyle: "short",
});
export function status(now, closed, holidays) {
  const [day, time] = clock.format(now).split(" ");
  if (closed.includes(day)) return ["special"];
  if (holidays.includes(day)) return ["holiday"];
  const slots = schedule[new Date(day).getUTCDay()];
  const h = Number(time.slice(0, 2));
  for (const [from, to] of slots) {
    if (h < from) return ["later", from];
    if (h < to) return ["open", to];
  }
  return ["closed"];
}
