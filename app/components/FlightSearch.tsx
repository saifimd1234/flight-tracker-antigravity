'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function FlightSearch() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [flightNum, setFlightNum] = useState(searchParams.get('flight_iata') || '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (flightNum.trim()) {
            router.push(`/?flight_iata=${flightNum.trim()}`);
        }
    };

    return (
        <form onSubmit={handleSearch} className="flex gap-4 w-full max-w-lg mb-8">
            <input
                type="text"
                value={flightNum}
                onChange={(e) => setFlightNum(e.target.value)}
                placeholder="Enter Flight Number (e.g. UA828)"
                className="flex-1 p-4 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
            <button
                type="submit"
                className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-colors shadow-lg shadow-blue-900/20"
            >
                Track
            </button>
        </form>
    );
}
