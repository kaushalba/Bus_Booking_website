import React, { useState, useMemo } from 'react';
import { FaSearch, FaBus, FaMapMarkerAlt, FaRoute, FaClock, FaFilter } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './Routes.css';

const RoutesDirectory = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedRegion, setSelectedRegion] = useState('all');

    // Comprehensive Sri Lankan Bus Routes with Route Numbers
    const allRoutes = [
        // Colombo Routes
        { number: '1', from: 'Colombo', to: 'Kandy', via: 'Kaduwela, Kadugannawa', duration: '3.5 hrs', region: 'Central' },
        { number: '2', from: 'Colombo', to: 'Galle', via: 'Panadura, Kalutara, Aluthgama', duration: '2.5 hrs', region: 'Southern' },
        { number: '3', from: 'Colombo', to: 'Matara', via: 'Galle, Hikkaduwa', duration: '3.5 hrs', region: 'Southern' },
        { number: '4', from: 'Colombo', to: 'Negombo', via: 'Ja-Ela, Katunayake', duration: '1 hr', region: 'Western' },
        { number: '5', from: 'Colombo', to: 'Kurunegala', via: 'Pasyala, Warakapola', duration: '2.5 hrs', region: 'North Western' },
        { number: '6', from: 'Colombo', to: 'Anuradhapura', via: 'Kurunegala, Dambulla', duration: '5 hrs', region: 'North Central' },
        { number: '7', from: 'Colombo', to: 'Trincomalee', via: 'Kurunegala, Habarana', duration: '7 hrs', region: 'Eastern' },
        { number: '8', from: 'Colombo', to: 'Jaffna', via: 'Anuradhapura, Vavuniya', duration: '8 hrs', region: 'Northern' },
        { number: '9', from: 'Colombo', to: 'Batticaloa', via: 'Polonnaruwa, Valaichchenai', duration: '7.5 hrs', region: 'Eastern' },
        { number: '10', from: 'Colombo', to: 'Badulla', via: 'Kandy, Nuwara Eliya', duration: '7 hrs', region: 'Uva' },

        // Kandy Routes
        { number: '11', from: 'Kandy', to: 'Nuwara Eliya', via: 'Gampola, Ramboda', duration: '2.5 hrs', region: 'Central' },
        { number: '12', from: 'Kandy', to: 'Ella', via: 'Nuwara Eliya, Haputale', duration: '6 hrs', region: 'Uva' },
        { number: '13', from: 'Kandy', to: 'Badulla', via: 'Nuwara Eliya, Welimada', duration: '5.5 hrs', region: 'Uva' },
        { number: '14', from: 'Kandy', to: 'Matale', via: 'Ukuwela', duration: '1 hr', region: 'Central' },
        { number: '15', from: 'Kandy', to: 'Dambulla', via: 'Matale', duration: '2 hrs', region: 'Central' },
        { number: '16', from: 'Kandy', to: 'Polonnaruwa', via: 'Dambulla, Habarana', duration: '4 hrs', region: 'North Central' },
        { number: '17', from: 'Kandy', to: 'Anuradhapura', via: 'Dambulla', duration: '3.5 hrs', region: 'North Central' },
        { number: '18', from: 'Kandy', to: 'Kegalle', via: 'Mawanella', duration: '2 hrs', region: 'Sabaragamuwa' },
        { number: '19', from: 'Kandy', to: 'Ratnapura', via: 'Kegalle, Avissawella', duration: '4 hrs', region: 'Sabaragamuwa' },
        { number: '20', from: 'Kandy', to: 'Mahiyangana', via: 'Teldeniya, Hasalaka', duration: '3 hrs', region: 'Uva' },
        { number: '21', from: 'Kandy', to: 'Trincomalee', via: 'Mahiyangana, Polonnaruwa', duration: '6 hrs', region: 'Eastern' },
        { number: '22', from: 'Kandy', to: 'Ampara', via: 'Mahiyangana, Badulla', duration: '6.5 hrs', region: 'Eastern' },

        // Galle Routes
        { number: '23', from: 'Galle', to: 'Matara', via: 'Unawatuna, Weligama', duration: '1 hr', region: 'Southern' },
        { number: '24', from: 'Galle', to: 'Hambantota', via: 'Matara, Tangalle', duration: '2.5 hrs', region: 'Southern' },
        { number: '25', from: 'Galle', to: 'Deniyaya', via: 'Akuressa', duration: '2 hrs', region: 'Southern' },
        { number: '26', from: 'Galle', to: 'Ratnapura', via: 'Elpitiya, Rakwana', duration: '3.5 hrs', region: 'Sabaragamuwa' },

        // Kurunegala Routes
        { number: '27', from: 'Kurunegala', to: 'Puttalam', via: 'Chilaw', duration: '2 hrs', region: 'North Western' },
        { number: '28', from: 'Kurunegala', to: 'Anuradhapura', via: 'Galgamuwa', duration: '2.5 hrs', region: 'North Central' },
        { number: '29', from: 'Kurunegala', to: 'Dambulla', via: 'Galewela', duration: '2 hrs', region: 'Central' },
        { number: '30', from: 'Kurunegala', to: 'Kandy', via: 'Mawathagama', duration: '2 hrs', region: 'Central' },

        // Anuradhapura Routes
        { number: '31', from: 'Anuradhapura', to: 'Jaffna', via: 'Vavuniya, Kilinochchi', duration: '4 hrs', region: 'Northern' },
        { number: '32', from: 'Anuradhapura', to: 'Mannar', via: 'Medawachchiya', duration: '3 hrs', region: 'Northern' },
        { number: '33', from: 'Anuradhapura', to: 'Trincomalee', via: 'Habarana', duration: '3.5 hrs', region: 'Eastern' },
        { number: '34', from: 'Anuradhapura', to: 'Polonnaruwa', via: 'Habarana', duration: '2.5 hrs', region: 'North Central' },

        // Jaffna Routes
        { number: '35', from: 'Jaffna', to: 'Vavuniya', via: 'Kilinochchi', duration: '2.5 hrs', region: 'Northern' },
        { number: '36', from: 'Jaffna', to: 'Mannar', via: 'Elephant Pass', duration: '3.5 hrs', region: 'Northern' },
        { number: '37', from: 'Jaffna', to: 'Point Pedro', via: 'Nallur', duration: '1 hr', region: 'Northern' },

        // Trincomalee Routes
        { number: '38', from: 'Trincomalee', to: 'Batticaloa', via: 'Kanthale, Valaichchenai', duration: '3 hrs', region: 'Eastern' },
        { number: '39', from: 'Trincomalee', to: 'Polonnaruwa', via: 'Habarana', duration: '2.5 hrs', region: 'North Central' },

        // Batticaloa Routes
        { number: '40', from: 'Batticaloa', to: 'Ampara', via: 'Kalmunai', duration: '2 hrs', region: 'Eastern' },
        { number: '41', from: 'Batticaloa', to: 'Badulla', via: 'Chenkaladi, Mahiyangana', duration: '5 hrs', region: 'Uva' },

        // Nuwara Eliya Routes
        { number: '42', from: 'Nuwara Eliya', to: 'Badulla', via: 'Welimada, Bandarawela', duration: '3 hrs', region: 'Uva' },
        { number: '43', from: 'Nuwara Eliya', to: 'Ella', via: 'Haputale', duration: '3.5 hrs', region: 'Uva' },
        { number: '44', from: 'Nuwara Eliya', to: 'Hatton', via: 'Talawakelle', duration: '1.5 hrs', region: 'Central' },

        // Ratnapura Routes
        { number: '45', from: 'Ratnapura', to: 'Embilipitiya', via: 'Pelmadulla', duration: '1.5 hrs', region: 'Sabaragamuwa' },
        { number: '46', from: 'Ratnapura', to: 'Hambantota', via: 'Embilipitiya', duration: '3.5 hrs', region: 'Southern' },
        { number: '47', from: 'Ratnapura', to: 'Balangoda', via: 'Pelmadulla', duration: '2 hrs', region: 'Sabaragamuwa' },

        // Additional Important Routes
        { number: '48', from: 'Matara', to: 'Hambantota', via: 'Tangalle', duration: '1.5 hrs', region: 'Southern' },
        { number: '49', from: 'Polonnaruwa', to: 'Batticaloa', via: 'Valaichchenai', duration: '3 hrs', region: 'Eastern' },
        { number: '50', from: 'Badulla', to: 'Mahiyangana', via: 'Passara', duration: '2.5 hrs', region: 'Uva' },
    ];

    const regions = ['all', 'Western', 'Central', 'Southern', 'Northern', 'Eastern', 'North Western', 'North Central', 'Uva', 'Sabaragamuwa'];

    // Filter and search routes
    const filteredRoutes = useMemo(() => {
        return allRoutes.filter(route => {
            const matchesSearch =
                route.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
                route.to.toLowerCase().includes(searchQuery.toLowerCase()) ||
                route.number.includes(searchQuery) ||
                route.via.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesRegion = selectedRegion === 'all' || route.region === selectedRegion;

            return matchesSearch && matchesRegion;
        });
    }, [searchQuery, selectedRegion, allRoutes]);

    const handleRouteClick = (route) => {
        navigate(`/search?from=${route.from.toLowerCase()}&to=${route.to.toLowerCase()}`);
    };

    return (
        <div className="routes-page">
            {/* Header Section */}
            <section className="routes-header">
                <div className="container">
                    <h1><FaRoute /> Sri Lanka Bus Routes Directory</h1>
                    <p>Complete list of intercity bus routes with official route numbers</p>
                </div>
            </section>

            {/* Search and Filter Section */}
            <section className="routes-controls">
                <div className="container">
                    <div className="controls-wrapper">
                        <div className="search-box">
                            <FaSearch className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search by route number, city, or via..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className="filter-box">
                            <FaFilter className="filter-icon" />
                            <select
                                value={selectedRegion}
                                onChange={(e) => setSelectedRegion(e.target.value)}
                            >
                                {regions.map(region => (
                                    <option key={region} value={region}>
                                        {region === 'all' ? 'All Regions' : region + ' Province'}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="results-count">
                        Showing {filteredRoutes.length} of {allRoutes.length} routes
                    </div>
                </div>
            </section>

            {/* Routes List */}
            <section className="routes-list-section">
                <div className="container">
                    <div className="routes-table">
                        <div className="table-header">
                            <div className="col-route">Route No.</div>
                            <div className="col-from">From</div>
                            <div className="col-to">To</div>
                            <div className="col-via">Via</div>
                            <div className="col-duration">Duration</div>
                            <div className="col-action">Action</div>
                        </div>

                        <div className="table-body">
                            {filteredRoutes.map((route, index) => (
                                <div key={index} className="table-row" onClick={() => handleRouteClick(route)}>
                                    <div className="col-route">
                                        <span className="route-number">{route.number}</span>
                                    </div>
                                    <div className="col-from">
                                        <FaMapMarkerAlt className="location-icon from" />
                                        {route.from}
                                    </div>
                                    <div className="col-to">
                                        <FaMapMarkerAlt className="location-icon to" />
                                        {route.to}
                                    </div>
                                    <div className="col-via">{route.via}</div>
                                    <div className="col-duration">
                                        <FaClock className="clock-icon" />
                                        {route.duration}
                                    </div>
                                    <div className="col-action">
                                        <button className="btn-search-route">
                                            <FaBus /> Search Buses
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {filteredRoutes.length === 0 && (
                        <div className="no-results">
                            <FaRoute />
                            <h3>No routes found</h3>
                            <p>Try adjusting your search or filter criteria</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default RoutesDirectory;