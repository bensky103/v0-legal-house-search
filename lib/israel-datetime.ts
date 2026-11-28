// Turning a stored "YYYY-MM-DD" into the full ISO 8601 date-time that structured
// data has to carry.
//
// Search Console reported two issues against every video on the site: the
// uploadDate value was not a valid date-time, and it had no timezone. Both came
// from emitting the stored calendar date verbatim — Google wants a point in time,
// not a day. The articles had exactly the same shape in datePublished and
// dateModified and were simply not reported yet, so both go through here now.
//
// Midnight is the honest reading of a date-only value: the start of that day
// where the work was done and published. Israel moves its clocks at 02:00, so
// 00:00 is never inside a transition and the day's offset is unambiguous —
// +02:00 in winter, +03:00 under daylight saving.
//
// The offset is derived from the date rather than hardcoded, so it stays correct
// across daylight-saving boundaries and in future years when the transition
// dates move. It takes two passes: the first has to guess an instant before it
// can ask what the offset at that instant was.

const TIME_ZONE = "Asia/Jerusalem"

function offsetMinutesAt(utcMs: number): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    timeZoneName: "longOffset",
  }).formatToParts(new Date(utcMs))
  const name = parts.find((part) => part.type === "timeZoneName")?.value ?? "GMT+00:00"
  const match = /GMT([+-])(\d{2}):(\d{2})/.exec(name)
  if (!match) return 0
  return (match[1] === "-" ? -1 : 1) * (Number(match[2]) * 60 + Number(match[3]))
}

/**
 * `YYYY-MM-DD` → `YYYY-MM-DDT00:00:00+02:00` (or `+03:00` under daylight saving),
 * midnight Israel time on that date.
 *
 * A value that is already a full date-time is returned untouched, so a date that
 * gains a real time later does not get flattened back to midnight.
 */
export function israelDateTime(date: string): string {
  if (date.includes("T")) return date

  const utcMidnight = Date.parse(`${date}T00:00:00Z`)
  if (Number.isNaN(utcMidnight)) return date

  const minutes = offsetMinutesAt(utcMidnight - offsetMinutesAt(utcMidnight) * 60_000)
  const sign = minutes < 0 ? "-" : "+"
  const abs = Math.abs(minutes)
  const hh = String(Math.floor(abs / 60)).padStart(2, "0")
  const mm = String(abs % 60).padStart(2, "0")
  return `${date}T00:00:00${sign}${hh}:${mm}`
}
