import { NextResponse } from 'next/server';

const MOCK_FLIGHTS = [
    {
        flightNumber: 'AA123',
        airline: 'American Airlines',
        origin: {
            code: 'JFK',
            city: 'New York',
            timeZone: 'America/New_York',
        },
        destination: {
            code: 'LHR',
            city: 'London',
            timeZone: 'Europe/London',
        },
        departureTime: '2025-12-16T18:00:00-05:00',
        arrivalTime: '2025-12-17T06:00:00+00:00',
        status: 'On Time',
    },
    {
        flightNumber: 'BA456',
        airline: 'British Airways',
        origin: {
            code: 'LHR',
            city: 'London',
            timeZone: 'Europe/London',
        },
        destination: {
            code: 'JFK',
            city: 'New York',
            timeZone: 'America/New_York',
        },
        departureTime: '2025-12-16T14:00:00+00:00',
        arrivalTime: '2025-12-16T17:00:00-05:00',
        status: 'Delayed',
    },
    {
        flightNumber: 'DL789',
        airline: 'Delta',
        origin: {
            code: 'LAX',
            city: 'Los Angeles',
            timeZone: 'America/Los_Angeles',
        },
        destination: {
            code: 'HND',
            city: 'Tokyo',
            timeZone: 'Asia/Tokyo',
        },
        departureTime: '2025-12-16T10:00:00-08:00',
        arrivalTime: '2025-12-17T14:00:00+09:00',
        status: 'Boarding',
    },
];

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('flightNumber');

    if (!query) {
        return NextResponse.json(MOCK_FLIGHTS); // Return all if no query, or handle differently
    }

    const flight = MOCK_FLIGHTS.find(f => f.flightNumber.toLowerCase() === query.toLowerCase());

    if (flight) {
        return NextResponse.json([flight]);
    } else {
        return NextResponse.json([], { status: 404 });
    }
}
