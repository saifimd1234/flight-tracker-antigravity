import { getFlights } from "@/lib/api";
import FlightCard from "./components/FlightCard";
import FlightSearch from "./components/FlightSearch";

export default async function Home({
    searchParams,
}: {
    searchParams: { [key: string]: string | string[] | undefined };
}) {
    const flightIata = typeof searchParams.flight_iata === 'string' ? searchParams.flight_iata : undefined;
    const flights = flightIata ? await getFlights(flightIata) : [];

    return (
        <main className="min-h-screen bg-gray-950 flex flex-col items-center py-24 px-4 sm:px-8">
            <div className="w-full max-w-4xl flex flex-col items-center">
                <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-6 text-center">
                    Flight Tracker
                </h1>
                <p className="text-slate-400 text-lg mb-12 text-center max-w-xl">
                    Real-time flight status and tracking powered by Aviation Stack.
                    Enter your flight number below to get started.
                </p>

                <FlightSearch />

                <div className="w-full space-y-6 flex flex-col items-center">
                    {flightIata && flights.length === 0 && (
                        <div className="p-6 rounded-lg bg-red-500/10 border border-red-500/20 text-red-200">
                            No flights found for "{flightIata}". Please check the flight number.
                        </div>
                    )}

                    {flights.map((flight, index) => (
                        <FlightCard key={index} flight={flight} />
                    ))}

                    {!flightIata && (
                        <div className="mt-12 opacity-50 text-gray-600 text-sm">
                            Example: Try "UA828" or "AA100"
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
