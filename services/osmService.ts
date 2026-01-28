
import { SearchQuery } from '../types';

/**
 * Service to fetch real-world business data from OpenStreetMap
 */
export const fetchOSMLeads = async (query: SearchQuery): Promise<any[]> => {
  const { city, country, category } = query;
  
  // 1. Resolve Area ID first (using Nominatim)
  // Nominatim requests should ideally have a descriptive User-Agent
  const areaQuery = `https://nominatim.openstreetmap.org/search?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&format=json&limit=1`;
  const areaResponse = await fetch(areaQuery, {
    headers: {
      'Accept-Language': 'en'
    }
  });
  const areaData = await areaResponse.json();

  if (!areaData || areaData.length === 0) {
    throw new Error('Could not find location coordinates for the selected city.');
  }

  const lat = areaData[0].lat;
  const lon = areaData[0].lon;
  const radius = 5000; // 5km radius

  // Overpass Query - Using 'out center' is critical for getting coordinates for 'way' (building/area) elements
  const overpassQuery = `
    [out:json][timeout:25];
    (
      node["amenity"~"${category}",i](around:${radius},${lat},${lon});
      node["shop"~"${category}",i](around:${radius},${lat},${lon});
      way["amenity"~"${category}",i](around:${radius},${lat},${lon});
      way["shop"~"${category}",i](around:${radius},${lat},${lon});
    );
    out center;
  `.trim();

  const response = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST',
    body: `data=${encodeURIComponent(overpassQuery)}`,
  });

  if (!response.ok) {
    if (response.status === 429) throw new Error('Too many requests to OSM. Please wait a moment.');
    throw new Error('Failed to fetch from Overpass API');
  }

  const result = await response.json();
  return result.elements || [];
};

/**
 * Fetches available countries from OSM (Administrative level 2)
 */
export const fetchCountries = async (): Promise<string[]> => {
  const query = `
    [out:json][timeout:10];
    relation["admin_level"="2"]["boundary"="administrative"];
    out tags;
  `.trim();

  const response = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST',
    body: `data=${encodeURIComponent(query)}`,
  });

  if (!response.ok) return ['United Kingdom', 'United States', 'Germany', 'France', 'Canada', 'Australia', 'Pakistan']; // Robust Fallback
  
  const result = await response.json();
  const countries = result.elements
    .map((el: any) => el.tags?.name || el.tags?.['name:en'])
    .filter(Boolean)
    .sort();
    
  return Array.from(new Set(countries)) as string[];
};

/**
 * Fetches cities/towns for a specific country from OSM
 */
export const fetchCities = async (country: string): Promise<string[]> => {
  const query = `
    [out:json][timeout:15];
    area["name"="${country}"]["admin_level"="2"]->.a;
    (
      node["place"~"city|town"](area.a);
    );
    out tags;
  `.trim();

  const response = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST',
    body: `data=${encodeURIComponent(query)}`,
  });

  if (!response.ok) return [];

  const result = await response.json();
  const cities = result.elements
    .map((el: any) => el.tags?.name || el.tags?.['name:en'])
    .filter(Boolean)
    .sort();

  return Array.from(new Set(cities)) as string[];
};
