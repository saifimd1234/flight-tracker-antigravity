import { Flight } from '@/app/types/aviation-stack';

interface FlightCardProps {
    flight: Flight;
}

export default function FlightCard({ flight }: FlightCardProps) {
    const statusColors = {
        scheduled: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
        active: 'bg-green-500/20 text-green-300 border-green-500/30',
        landed: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
        cancelled: 'bg-red-500/20 text-red-300 border-red-500/30',
        incident: 'bg-red-500/20 text-red-300 border-red-500/30',
        diverted: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    };

    const statusStyle = statusColors[flight.flight_status] || statusColors.scheduled;

    return (
        <div className="w-full max-w-4xl bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/10 transition-all duration-300">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-3xl font-bold text-white">{flight.airline.name}</h2>
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-white/10 text-white/70">
                            {flight.flight.iata}
                        </span>
                    </div>
                    <p className="text-gray-400 text-sm">Date: {flight.flight_date}</p>
                </div>
                <div className={`px-4 py-2 rounded-full border ${statusStyle} uppercase tracking-wider text-sm font-bold`}>
                    {flight.flight_status}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                {/* Departure */}
                <div className="flex flex-col">
                    <span className="text-gray-400 text-sm uppercase tracking-wider mb-1">Departure</span>
                    <span className="text-4xl font-bold text-white mb-1">{flight.departure.iata}</span>
                    <span className="text-lg text-gray-300 truncate font-medium">{flight.departure.airport}</span>
                    <p className="text-sm text-gray-500 mt-2">
                        Scheduled: {new Date(flight.departure.scheduled).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                </div>

                {/* Path Visual */}
                <div className="hidden md:flex flex-col items-center justify-center relative">
                    <div className="w-full h-0.5 bg-gradient-to-r from-gray-700 via-gray-500 to-gray-700 absolute"></div>
                    <div className="bg-gray-900 border border-gray-600 rounded-full p-2 z-10 rotate-90 transform">
                        <svg className="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                        </svg>
                    </div>
                </div>

                {/* Arrival */}
                <div className="flex flex-col md:items-end md:text-right">
                    <span className="text-gray-400 text-sm uppercase tracking-wider mb-1">Arrival</span>
                    <span className="text-4xl font-bold text-white mb-1">{flight.arrival.iata}</span>
                    <span className="text-lg text-gray-300 truncate font-medium">{flight.arrival.airport}</span>
                    <p className="text-sm text-gray-500 mt-2">
                        Scheduled: {new Date(flight.arrival.scheduled).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                </div>
            </div>
        </div>
    );
}
