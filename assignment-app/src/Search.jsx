import { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";

import DataFetchComponent from "./components/DataFetch";
import Dropdown from "./components/Dropdown";
import SearchBox from "./components/Searchbox";
import StatsBoxes from "./components/StatsBoxes";

export default function Search({ context }) {
  const { searchTerm, selectedOption, stats, setSearchTerm, setSelectedOption, setStats } = context;

  const handleUpdateStats = useCallback((newStats) => {
    setStats(newStats);
  }, []); // 2. Empty array means this function never changes instances

  //const handleRouteRedirect = () => {
    // Navigate programmatically and pack your context variable along for the ride
    // navigate('/', { 
    //   context: { 
    //     searchTerm,
    //     selectedOption,
    //     stats
    //   } 
    //});
  //}

  useEffect(() => {
    console.log("Search term updated to:", searchTerm);
  }, [searchTerm]);

  useEffect(() => {
    console.log("Selected option updated to:", selectedOption);
  }, [selectedOption]);

  return (
    <div style={{ padding: "20px" }}>
      <h3>Select data point to filter by:</h3>
      <Dropdown
        label={selectedOption || "Select Option"}
        options={["gender", "operatingSystem", "model", "behaviorclass"]}
        onSelect={(option) => setSelectedOption(option)} // Updates state
      />

      <h3>Search by keyword</h3>
      <SearchBox
        searchTerm={searchTerm}
        placeholder="Search..."
        onSearchChange={(value) => {
          setSearchTerm(value);
        }} // Updates state directly
      />
      Displaying {stats?.count} records matching your search criteria.
      <StatsBoxes 
        usage={stats.usage}
        appCount={stats.appCount}
        screenTime={stats.screenTime}
        age={stats.age}
        count={stats.count}
      />

      {/* 2. Pass variables to the Data Component as dynamic parameters */}
      <DataFetchComponent
        apiUrl="http://localhost:5173/api/data/search"
        query={searchTerm}
        filter={selectedOption}
        onUpdateStats={handleUpdateStats} // Callback to update stats
      />
    </div>
  );
}
