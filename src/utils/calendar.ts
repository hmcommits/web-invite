export interface CalendarPayload {
  title: string;
  details: string;
  location: string;
  startIsoLocal: string; // YYYYMMDDTHHMMSS
  endIsoLocal: string;   // YYYYMMDDTHHMMSS
}

export function buildGoogleCalendarUrl(ev: CalendarPayload): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: ev.title,
    dates: `${ev.startIsoLocal}/${ev.endIsoLocal}`,
    details: ev.details,
    location: ev.location,
    ctz: "Asia/Kolkata"
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(ev: CalendarPayload, filename = "wedding-invite.ics"): void {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Royal Heritage Wedding Invite//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `DTSTART;TZID=Asia/Kolkata:${ev.startIsoLocal}`,
    `DTEND;TZID=Asia/Kolkata:${ev.endIsoLocal}`,
    `SUMMARY:${ev.title}`,
    `DESCRIPTION:${ev.details.replace(/\n/g, "\\n")}`,
    `LOCATION:${ev.location}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
