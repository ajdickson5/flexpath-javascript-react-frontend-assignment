import React, { useState } from 'react';

const SearchBox = ({ searchTerm, placeholder, onSearchChange }) => {
  //const [searchTerm, setSearchTerm] = useState('');

  const handleInputChange = (event) => {
    const value = event.target.value;
    onSearchChange(value); // Passes the current value back to the parent
  };

  return (
    <div className="search-box-container">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        className="search-input"
        placeholder={placeholder || "Search..."}
        value={searchTerm}
        onChange={handleInputChange}
      />
    </div>
  );
};

export default SearchBox;
