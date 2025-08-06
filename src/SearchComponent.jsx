import React, { useState, useEffect } from 'react';
import { useDebounce } from './useDebounce';

function SearchComponent() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (debouncedQuery) {
      console.log('Searching for:', debouncedQuery); // Replace with API call
    }
  }, [debouncedQuery]);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={e => setQuery(e.target.value)}
        style={{ padding: '10px', width: '200px' }}
      />
      <p>Debounced: {debouncedQuery}</p>
    </div>
  );
}

export default SearchComponent;
