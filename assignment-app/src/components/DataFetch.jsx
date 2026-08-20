import React, { useState, useEffect } from "react";
import DeviceTable from "./DeviceTable";

// Calculate statistics for the stats boxes
const calculateStats = (data, key) => {
  const values = data
    .map((record) => parseFloat(record[key]))
    .filter((val) => !isNaN(val));
  if (values.length === 0) return { average: 0, median: 0 };

  const average = +(
    values.reduce((sum, val) => sum + val, 0) / values.length
  ).toFixed(2);
  const sortedValues = values.sort((a, b) => a - b);
  const mid = Math.floor(sortedValues.length / 2);
  const median =
    sortedValues.length % 2 !== 0
      ? +sortedValues[mid].toFixed(2)
      : +((sortedValues[mid - 1] + sortedValues[mid]) / 2).toFixed(2);

  return { average, median };
};

const DataFetchComponent = ({ apiUrl, query, filter, onUpdateStats }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Automatically triggers whenever parent props (query or filter) change
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // Construct query string with search input and dropdown filters
        const response = await fetch(`${apiUrl}?keyword=${encodeURIComponent(query)}&filterType=${encodeURIComponent(filter)}`);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        setData(result); 
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [apiUrl, query, filter]); // Listeners array

  useEffect(() => {
    // Only calculate and update if we aren't loading and have data
    if (!loading && !error) {
      onUpdateStats({
        usage: calculateStats(data, "App Usage Time (min/day)"),
        appCount: calculateStats(data, "Number of Apps Installed"),
        screenTime: calculateStats(data, "Screen On Time (hours/day)"),
        age: calculateStats(data, "Age"),
        count: data.length, // Update record count
      });
    }
  }, [data, loading, error, onUpdateStats]); // Triggers only when data changes

  // Render statements go at the absolute bottom
  if (loading) return <div>Searching records...</div>;
  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;


  if (loading) return <div>Searching records...</div>;

  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;

  return (
    <div>
      <DeviceTable data={data} />
    </div>
  );
};

export default DataFetchComponent;
