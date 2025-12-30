
import { RevenueRecord, CompMapping } from './types';

export interface SeasonDefinition {
  year: number;
  location: 'Hawaii' | 'Utah';
  name: string;
  start: string;
  end: string;
}

export const RATE_SEASONS: SeasonDefinition[] = [
  // 2025 Utah
  { year: 2025, location: 'Utah', name: 'Snowbird', start: '2025-01-05', end: '2025-01-17' },
  { year: 2025, location: 'Utah', name: 'Winter Start', start: '2025-01-18', end: '2025-01-31' },
  { year: 2025, location: 'Utah', name: 'Winter High', start: '2025-02-01', end: '2025-02-14' },
  { year: 2025, location: 'Utah', name: 'Presidents', start: '2025-02-15', end: '2025-02-22' },
  { year: 2025, location: 'Utah', name: 'Spring Break', start: '2025-02-23', end: '2025-04-12' },
  { year: 2025, location: 'Utah', name: 'Spring End', start: '2025-04-13', end: '2025-05-30' },
  { year: 2025, location: 'Utah', name: 'Summer Start', start: '2025-05-31', end: '2025-06-13' },
  { year: 2025, location: 'Utah', name: 'Summer High', start: '2025-06-14', end: '2025-08-09' },
  { year: 2025, location: 'Utah', name: 'Summer End', start: '2025-08-10', end: '2025-08-30' },
  { year: 2025, location: 'Utah', name: 'Back to School', start: '2025-08-31', end: '2025-09-26' },
  { year: 2025, location: 'Utah', name: 'Fall Start', start: '2025-09-27', end: '2025-11-21' },
  { year: 2025, location: 'Utah', name: 'Thanksgiving', start: '2025-11-22', end: '2025-11-29' },
  { year: 2025, location: 'Utah', name: 'Fall End', start: '2025-11-30', end: '2025-12-19' },
  { year: 2025, location: 'Utah', name: 'Christmas', start: '2025-12-20', end: '2025-12-27' },
  // 2026 Utah
  { year: 2026, location: 'Utah', name: 'New Years', start: '2025-12-28', end: '2026-01-03' },
  { year: 2026, location: 'Utah', name: 'Snowbird', start: '2026-01-04', end: '2026-01-16' },
  { year: 2026, location: 'Utah', name: 'Winter Start', start: '2026-01-17', end: '2026-01-30' },
  { year: 2026, location: 'Utah', name: 'Winter High', start: '2026-01-31', end: '2026-02-13' },
  { year: 2026, location: 'Utah', name: 'Presidents', start: '2026-02-14', end: '2026-02-21' },
  { year: 2026, location: 'Utah', name: 'Spring Break', start: '2026-02-22', end: '2026-04-11' },
  { year: 2026, location: 'Utah', name: 'Spring End', start: '2026-04-12', end: '2026-05-29' },
  { year: 2026, location: 'Utah', name: 'Summer Start', start: '2026-05-30', end: '2026-06-12' },
  { year: 2026, location: 'Utah', name: 'Summer High', start: '2026-06-13', end: '2026-08-08' },
  { year: 2026, location: 'Utah', name: 'Summer End', start: '2026-08-09', end: '2026-08-29' },
  { year: 2026, location: 'Utah', name: 'Back to School', start: '2026-08-30', end: '2026-09-25' },
  { year: 2026, location: 'Utah', name: 'Fall Start', start: '2026-09-26', end: '2026-11-21' },
  { year: 2026, location: 'Utah', name: 'Thanksgiving', start: '2026-11-22', end: '2026-11-28' },
  { year: 2026, location: 'Utah', name: 'Fall End', start: '2026-11-29', end: '2026-12-18' },
  { year: 2026, location: 'Utah', name: 'Christmas', start: '2026-12-19', end: '2026-12-26' },
  { year: 2026, location: 'Utah', name: 'New Years', start: '2026-12-27', end: '2027-01-02' }
];

export const getSeason = (dateStr: string, location: string): string => {
  if (!dateStr) return '#N/A';
  const loc = location.toLowerCase().includes('hawaii') ? 'Hawaii' : 'Utah';
  const targetDate = new Date(dateStr);
  const found = RATE_SEASONS.find(s => {
    const start = new Date(s.start);
    const end = new Date(s.end);
    return s.location === loc && targetDate >= start && targetDate <= end;
  });
  return found ? found.name : '#N/A';
};

export const COMP_LIBRARY: CompMapping[] = [
  { property: 'PWS-957', bucket: 'PWS-957', comps: ['Woodside Haus', 'Abode 3bd pri home'] },
  { property: 'BBL-251', bucket: 'BB-351C', comps: ['BBL-152', 'BBL-103'] },
  { property: 'PEA-1009', bucket: 'PEA-1009', comps: ['Abode at Hollow Mountain', 'Abode on Cloud Nine'] },
  { property: 'ITT-22', bucket: 'ITT-22', comps: ['James Stewart'] },
  { property: 'LLC-103', bucket: 'LLC-103', comps: ['Lift Lodge 203', '2 BDRM Deluxe'] },
  { property: 'PNF-860', bucket: 'NF-860', comps: ['Abode at Quit-n-time', 'Park City Host'] }
];

export const REVENUE_DATA: RevenueRecord[] = [
  {
    id: '1',
    revenue: 1050.94,
    saleDate: '2025-08-12',
    location: 'Park City',
    resort: 'Park City',
    property: 'PWS-957',
    los: 4,
    arrival: '2026-03-07',
    departure: '2026-03-11',
    kbmAdr: 1050.94,
    bookingSource: 'Website',
    kbmOcc: 0,
    compUnit: '',
    compOcc: 0,
    channels: {},
    rateBucket: 'PWS-957',
    bookingWindow: 207,
    arrivalSeason: 'Spring Break',
    departureSeason: 'Spring Break'
  },
  {
    id: '2',
    revenue: 1155.25,
    saleDate: '2025-08-10',
    location: 'Park City',
    resort: 'Black Bear Lodge',
    property: 'BBL-251',
    los: 7,
    arrival: '2026-03-28',
    departure: '2026-04-04',
    kbmAdr: 1155.25,
    bookingSource: 'Marriott',
    kbmOcc: 0,
    compUnit: '',
    compOcc: 0,
    channels: {},
    rateBucket: 'BB-351A',
    bookingWindow: 230,
    arrivalSeason: 'Spring Break',
    departureSeason: 'Spring Break'
  }
];
