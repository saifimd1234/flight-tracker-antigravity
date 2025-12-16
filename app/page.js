'use client';

import { useState } from 'react';

export default function Home() {
    const [flightNum, setFlightNum] = useState('');
    const [flights, setFlights] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!flightNum.trim()) return;

        setLoading(true);
        setError('');
        setFlights(null);

        try {
            const res = await fetch(`/api/flights?flightNumber=${encodeURIComponent(flightNum)}`);
            const data = await res.json();

            if (res.ok && data.length > 0) {
                setFlights(data);
            } else {
                setError('No flights found with that number.');
            }
        } catch (err) {
            setError('Failed to fetch flight data.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main>
            <div className="background-blob blob-1"></div>
            <div className="background-blob blob-2"></div>

            <div className="container-sm">
                <h1 className="title">SkyTrack</h1>
                <p className="subtitle">Premium Flight Analytics</p>

                <form onSubmit={handleSearch} className="glass-panel search-form fade-in">
                    <div className="search-form">
                        <label htmlFor="flight" className="form-label">
                            Search by Flight Number
                        </label>
                        <div className="input-group">
                            <input
                                id="flight"
                                type="text"
                                value={flightNum}
                                onChange={(e) => setFlightNum(e.target.value)}
                                placeholder="Ex. AA123"
                                className="input-glass"
                                autoComplete="off"
                            />
                            <button
                                type="submit"
                                disabled={loading}
                                className={`btn-primary ${flightNum.trim() ? 'search-btn-animated' : ''}`}
                                aria-label="Search"
                            >
                                {loading ? (
                                    <div className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></div>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="11" cy="11" r="8"></circle>
                                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                    {error && <p className="error-msg">{error}</p>}
                </form>
            </div>

            <div className="container-lg">
                {flights && flights.map((flight) => (
                    <div key={flight.flightNumber} className="glass-panel fade-in">
                        <div className="card-header">
                            <div>
                                <span className="flight-label">Flight</span>
                                <div className="flight-number">
                                    {flight.flightNumber}
                                </div>
                            </div>
                            <div className="status-badge">
                                {flight.status}
                            </div>
                        </div>

                        <div className="route-container">
                            <div className="route-line"></div>
                            <div className="plane-icon">✈</div>

                            <div className="location">
                                <div className="airport-code">{flight.origin.code}</div>
                                <div className="city-name">{flight.origin.city}</div>
                                <div className="time-display">{new Date(flight.departureTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                            </div>

                            <div className="location">
                                <div className="airport-code">{flight.destination.code}</div>
                                <div className="city-name">{flight.destination.city}</div>
                                <div className="time-display">{new Date(flight.arrivalTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                            </div>
                        </div>

                        <div className="details-grid">
                            <div className="detail-block">
                                <div className="detail-label">Departure</div>
                                <div className="detail-value">
                                    {new Date(flight.departureTime).toLocaleDateString()}
                                </div>
                                <div className="detail-label" style={{ marginTop: '4px' }}>{flight.origin.timeZone}</div>
                            </div>
                            <div className="detail-block align-right">
                                <div className="detail-label">Arrival</div>
                                <div className="detail-value">
                                    {new Date(flight.arrivalTime).toLocaleDateString()}
                                </div>
                                <div className="detail-label" style={{ marginTop: '4px' }}>{flight.destination.timeZone}</div>
                            </div>
                        </div>

                        <div className="airline-info">
                            Airline: {flight.airline}
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
