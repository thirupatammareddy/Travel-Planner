// src/components/SearchResults.js
import React from 'react';
import { useLocation } from 'react-router-dom';

const SearchResults = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get('query');
  
  // Sample data for demonstration
  const data = [
    'Paris',
    'New York',
    'London',
    'Sydney',
    'Tokyo',
    'Berlin',
    'Rome',
    'Los Angeles',
  ];

  // Filter data based on the query
  const filteredData = data.filter(item =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h1>Search Results</h1>
      {query && <h2>Results for: {query}</h2>}
      <ul>
        {filteredData.length > 0 ? (
          filteredData.map((item, index) => (
            <li key={index}>{item}</li>
          ))
        ) : (
          <li>No results found</li>
        )}
      </ul>
    </div>
  );
};

export default SearchResults;
