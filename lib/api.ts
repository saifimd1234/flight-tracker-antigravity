import { ApiResponse, Flight } from "@/app/types/aviation-stack";

const API_KEY = 'e8f37d5e9c61104667ef2bec0d6523f4'; // Ideally in process.env
const BASE_URL = 'http://api.aviationstack.com/v1';

export async function getFlights(flightIata?: string): Promise<Flight[]> {
    const url = new URL(`${BASE_URL}/flights`);
    url.searchParams.append('access_key', API_KEY);

    if (flightIata) {
        url.searchParams.append('flight_iata', flightIata);
    }

    // Limit to 10 for safety
    url.searchParams.append('limit', '10');

    try {
        const res = await fetch(url.toString(), {
            // aviationstack free tier does not support HTTPS properly on some endpoints or requires specific handling, 
            // but client-side fetch to HTTP might be blocked if app is served via HTTPS. 
            // For server-side rendering/actions this is fine.
            cache: 'no-store'
        });

        if (!res.ok) {
            throw new Error(`Failed to fetch flights: ${res.statusText}`);
        }

        const json: ApiResponse = await res.json();
        return json.data || [];
    } catch (error) {
        console.error("API Error:", error);
        return [];
    }
}
