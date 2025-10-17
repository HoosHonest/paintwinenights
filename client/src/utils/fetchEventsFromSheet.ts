import Papa from 'papaparse';
import type { EventItem } from '@shared/types';

export async function fetchEventsFromSheet(): Promise<{ events: EventItem[]; lastUpdated: string }> {
  const sheetId = import.meta.env.VITE_SHEET_ID;
  const gid = import.meta.env.VITE_SHEET_GID;

  if (!sheetId || !gid) {
    console.warn('Google Sheets credentials not configured. Using mock data.');
    return {
      events: [],
      lastUpdated: new Date().toLocaleString()
    };
  }

  const csvUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&gid=${gid}`;

  try {
    const response = await fetch(csvUrl);
    const csvText = await response.text();

    const parsed = Papa.parse<string[]>(csvText, {
      header: false,
      skipEmptyLines: true,
    });

    const headers = parsed.data[0];
    const rows = parsed.data.slice(1);

    const events: EventItem[] = rows
      .map((row) => {
        const event: any = {};
        headers.forEach((header, index) => {
          event[header.trim()] = row[index]?.trim() || '';
        });

        return {
          id: event.id,
          status: event.status,
          title: event.title,
          dateISO: event.dateISO,
          durationMins: parseInt(event.durationMins) || 0,
          location: event.location,
          priceUSD: parseFloat(event.priceUSD) || 0,
          capacity: parseInt(event.capacity) || 0,
          spotsLeft: parseInt(event.spotsLeft) || 0,
          images: event.images ? event.images.split('|').map((img: string) => img.trim()) : [],
          rating: parseFloat(event.rating) || 0,
          reviewsCount: parseInt(event.reviewsCount) || 0,
          whatsapp: event.whatsapp || '573001234567',
        } as EventItem;
      })
      .filter((event) => event.status === 'live' && event.spotsLeft > 0);

    return {
      events,
      lastUpdated: new Date().toLocaleString(),
    };
  } catch (error) {
    console.error('Error fetching events from Google Sheets:', error);
    return {
      events: [],
      lastUpdated: new Date().toLocaleString(),
    };
  }
}
