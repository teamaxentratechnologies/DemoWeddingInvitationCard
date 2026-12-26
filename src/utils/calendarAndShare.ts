import type { WeddingEvent } from '../config/weddingConfig';

/**
 * Formats an ISO timestamp into the basic UTC format required by .ics and Google Calendar.
 */
function toCalendarUtc(iso: string): string {
  const date = new Date(iso);
  return date
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

export function downloadEventIcs(event: WeddingEvent, coupleLabel: string): void {
  const dtStart = toCalendarUtc(event.startIso);
  const dtEnd = toCalendarUtc(event.endIso);
  const now = toCalendarUtc(new Date().toISOString());

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.id}-${dtStart}@royal-wedding-invitation`,
    `DTSTAMP:${now}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcsText(`${event.name} — ${coupleLabel}`)}`,
    `DESCRIPTION:${escapeIcsText(`${event.description} Dress code: ${event.dressCode}.`)}`,
    `LOCATION:${escapeIcsText(`${event.venue}, ${event.address}`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([icsLines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}-${coupleLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function buildGoogleCalendarUrl(event: WeddingEvent, coupleLabel: string): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.name} — ${coupleLabel}`,
    dates: `${toCalendarUtc(event.startIso)}/${toCalendarUtc(event.endIso)}`,
    details: `${event.description}\n\nTheme: ${event.theme}\nDress code: ${event.dressCode}`,
    location: `${event.venue}, ${event.address}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildGoogleMapsDirectionsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export async function shareInvitation(
  title: string,
  text: string
): Promise<'shared' | 'copied' | 'failed'> {
  const shareUrl = window.location.href;
  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({ title, text, url: shareUrl });
      return 'shared';
    } catch (err) {
      if ((err as DOMException)?.name === 'AbortError') {
        return 'failed';
      }
    }
  }

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(`${text}\n${shareUrl}`);
      return 'copied';
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = `${text}\n${shareUrl}`;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    return 'copied';
  } catch {
    return 'failed';
  }
}
