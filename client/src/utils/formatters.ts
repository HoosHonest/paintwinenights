export function formatPriceUSD(price: number): string {
  return `$${price}`;
}

export function formatDate(dateISO: string): string {
  const date = new Date(dateISO);
  const options: Intl.DateTimeFormatOptions = { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true 
  };
  const formatted = date.toLocaleDateString('en-US', options);
  return formatted.replace(',', ' •');
}

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours === 0) return `${mins}min`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}min`;
}

export function makeWhatsAppLink(event: { title: string; dateISO: string; whatsapp?: string }): string {
  const phone = event.whatsapp || '573001234567';
  const message = encodeURIComponent(`Hi! I'm interested in "${event.title}" on ${formatDate(event.dateISO)}.`);
  return `https://wa.me/${phone}?text=${message}`;
}
