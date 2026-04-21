
export interface Location {
  id: string;
  name: string;
  lat: number;
  lon: number;
  cropType: string;
}

export const KARNATAKA_LOCATIONS: Location[] = [
  { id: 'mysore', name: 'Mysore Region', lat: 12.2958, lon: 76.6394, cropType: 'Rice' },
  { id: 'bangalore', name: 'Bangalore Rural', lat: 12.9716, lon: 77.5946, cropType: 'Ragi' },
  { id: 'hubli', name: 'Hubli North', lat: 15.3647, lon: 75.1240, cropType: 'Cotton' },
  { id: 'mandya', name: 'Mandya Fields', lat: 12.5218, lon: 76.8951, cropType: 'Sugarcane' },
  { id: 'hassan', name: 'Hassan Estate', lat: 13.0072, lon: 76.1020, cropType: 'Coffee' },
];
