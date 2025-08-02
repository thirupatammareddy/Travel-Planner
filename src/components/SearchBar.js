
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchChange = (e) => {
    setQuery(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query) {
      
      navigate(`/search?query=${query}`);
    }
  };

  return (
    <form onSubmit={handleSearchSubmit} style={{ margin: '20px 0' }}>
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={handleSearchChange}
        style={{
          padding: '8px',
          fontSize: '16px',
          width: '300px',
          marginRight: '10px',
          border: '1px solid #ccc',
          borderRadius: '4px',
        }}
      />
      <button type="submit">Search</button>
    </form>
  );
};

export default SearchBar;
