/** `2022-10` becomes `Oct ’22`. */
export function monthLabel(month: string): string {
  const [year = 0, number = 1] = month.split("-").map(Number);
  const name = new Date(Date.UTC(year, number - 1)).toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
  return `${name} ’${String(year).slice(-2)}`;
}

/** A role with no end shows the current month, so pages that call this must be rendered again now and then. */
export function rangeLabel(start: string, end = new Date().toISOString().slice(0, 7)): string {
  return `${monthLabel(start)} — ${monthLabel(end)}`;
}
