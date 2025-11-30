import React, { useState } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import MapArea from './components/map/MapArea';
import BakeryListPanel from './components/panels/BakeryListPanel';
import RankingTabs from './components/ranking/RankingTabs';
import TrendChart from './components/trends/TrendChart';
import SearchBar from './components/search/SearchBar';
import AllTimeBest from './components/recommendations/AllTimeBest';
import { bakeries, rankings, trends } from './data/mockData';
import './App.css';

function App() {
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleRegionSelect = (regionName) => {
    setSelectedRegion(regionName);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    // Simple mock search logic: if query matches a region, select it
    const regionMatch = bakeries.find(b => b.location.toLowerCase() === query.toLowerCase());
    if (regionMatch) {
      setSelectedRegion(regionMatch.location);
    } else {
      // Could filter list or show alert
      alert(`Searching for: ${query}`);
    }
  };

  const handleBakeryClick = (location) => {
    setSelectedRegion(location);
  };

  return (
    <div className="app-container">
      <Header />

      <main className="main-content">
        <div className="left-column">
          <section className="map-section">
            <MapArea
              onRegionSelect={handleRegionSelect}
              selectedRegion={selectedRegion}
            />
          </section>

          <section className="best-section">
            <AllTimeBest bakeries={bakeries} />
          </section>
        </div>

        <div className="right-column">
          <SearchBar onSearch={handleSearch} />

          {selectedRegion ? (
            <div className="panel-wrapper">
              <button
                className="back-button"
                onClick={() => setSelectedRegion(null)}
              >
                ← Back to Rankings
              </button>
              <BakeryListPanel
                selectedRegion={selectedRegion}
                bakeries={bakeries}
              />
            </div>
          ) : (
            <div className="dashboard-widgets">
              <RankingTabs
                rankings={rankings}
                onBakeryClick={handleBakeryClick}
              />
              <TrendChart trends={trends} />
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
