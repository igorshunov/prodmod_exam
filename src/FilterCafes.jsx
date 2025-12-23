import { useState } from 'react';

const FilterCafes = ({ onFilterChange }) => {
  const [selectedSubway, setSelectedSubway] = useState('All');

  const subways = [
    {
      name: "Арбатская",
      code: "Arbat",
    },
    {
      name: "Александровский сад",
      code: "Alexanders Garden",
    },
    {
      name: "Московская",
      code: "Moscow",
    },
    {
      name: "Парк Культуры",
      code: "Culture",
    },
    {
      name: "Театральная",
      code: "Theater",
    },
  ];

  const handleSubwayChange = (event) => {
    const value = event.target.value;
    setSelectedSubway(value);
    if (onFilterChange) {
      onFilterChange(value);
    }
  };

  return (
    <div className="controls">
      <select name="subway" id="subway" value={selectedSubway} onChange={handleSubwayChange}>
        <option value="All">Все</option>
        {subways.map((subway) => (
          <option key={subway.code} value={subway.code}>
            {subway.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterCafes;