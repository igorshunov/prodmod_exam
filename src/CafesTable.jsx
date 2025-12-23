import { useState, useEffect } from 'react';
import FilterCafes from './FilterCafes';

const CafesTable = () => {
  const [cafes, setCafes] = useState([]);
  const [filteredCafes, setFilteredCafes] = useState([]);
  const [selectedSubway, setSelectedSubway] = useState('All');

  // Mapping of option values to actual codes in the data
  // This handles the mismatch between what's shown in the dropdown and actual data
  const optionValueToDataCodeMap = {
    "Theater": "Theatr",  // Map the option value "Theater" to actual data code "Theatr"
  };

  useEffect(() => {
    // Fetch cafes data from the server
    const fetchCafes = async () => {
      try {
        const response = await fetch('/cafes');
        const data = await response.json();
        setCafes(data.cafes);
        setFilteredCafes(data.cafes);
      } catch (error) {
        console.error('Error fetching cafes:', error);
      }
    };

    fetchCafes();
  }, []);

  useEffect(() => {
    // Filter cafes based on selected subway
    if (selectedSubway === 'All') {
      setFilteredCafes(cafes);
    } else {
      // Map the option value to the actual data code for filtering
      const actualCode = optionValueToDataCodeMap[selectedSubway] || selectedSubway;
      const filtered = cafes.filter(cafe => cafe.subwayCode === actualCode);
      setFilteredCafes(filtered);
    }
  }, [selectedSubway, cafes]);

  const handleFilterChange = (subway) => {
    setSelectedSubway(subway);
  };

  return (
    <div id="container" className="container m-3">
      <div className="cafesTable">
        <FilterCafes onFilterChange={handleFilterChange} />
        <ul className="cardsList">
          {filteredCafes.map((cafe) => (
            <li key={cafe.id} className="card">
              <img
                src={cafe.img || 'https://via.placeholder.com/150'}
                alt=""
              />
              <h2>{cafe.name}</h2>
              <p>{cafe.desc}</p>
              <p>{cafe.address}</p>
              <p>Subway: {cafe.subwayCode}</p>
              <p>{cafe.workTime}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CafesTable;