export type FlightStatus = 'scheduled' | 'active' | 'landed' | 'cancelled' | 'incident' | 'diverted';

export interface AirportInfo {
    airport: string;
    timezone: string;
    iata: string;
    icao: string;
    terminal: string | null;
    gate: string | null;
    delay: number | null;
    scheduled: string;
    estimated: string;
    actual: string | null;
    estimated_runway: string | null;
    actual_runway: string | null;
}

export interface Airline {
    name: string;
    iata: string;
    icao: string;
}

export interface FlightDetails {
    number: string;
    iata: string;
    icao: string;
    codeshared: any | null;
}

export interface Aircraft {
    registration: string | null;
    iata: string | null;
    icao: string | null;
    icao24: string | null;
}

export interface LiveData {
    updated: string;
    latitude: number;
    longitude: number;
    altitude: number;
    direction: number;
    speed_horizontal: number;
    speed_vertical: number;
    is_ground: boolean;
}

export interface Flight {
    flight_date: string;
    flight_status: FlightStatus;
    departure: AirportInfo;
    arrival: AirportInfo;
    airline: Airline;
    flight: FlightDetails;
    aircraft: Aircraft | null;
    live: LiveData | null;
}

export interface Pagination {
    limit: number;
    offset: number;
    count: number;
    total: number;
}

export interface ApiResponse {
    pagination: Pagination;
    data: Flight[];
}
