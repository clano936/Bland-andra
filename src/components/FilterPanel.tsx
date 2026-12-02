import chili from '../assets/Exporterade/Chili.png';
import heart from '../assets/Exporterade/Hjärta.png';
import clock from '../assets/Exporterade/Klocka.png';
import beer from '../assets/Exporterade/Öl.png';
import person from '../assets/Exporterade/Personer.png';
import flexible from '../assets/Exporterade/Rörlighet.png';
import smile from '../assets/Exporterade/Smile.png';
import deep from '../assets/Exporterade/Tankebubla.png';
import type { FilterValues } from '../types/filterValues';
import styles from './FilterPanel.module.css';
import { useState } from 'react';

interface FilterPanelProps {
  filters: FilterValues;
  onChange: (filters: FilterValues) => void;
  onClose: () => void;
}

function FilterPanel({ filters, onChange, onClose }: FilterPanelProps) {
  function handleCategoryChange(category: keyof FilterValues['categories']) {
    onChange({
      ...filters,
      categories: {
        ...filters.categories,
        [category]: !filters.categories[category]
      }
    });
  }
  function handleReset() {
    onChange({
      players: 2,
      minTime: 5,
      maxTime: 15,
      categories: {
        spicy: false,
        family: false,
        drinking: false,
        love: false,
        deep: false,
        flexible: false,
        saved: false
      }
    });
  }
  const categoryNames = [
    'spicy',
    'family',
    'drinking',
    'love',
    'deep',
    'flexible'
  ] as const;

  function getImageSrcFromCategotyName(cat: string) {
    if (cat === 'spicy') {
      return chili;
    } else if (cat === 'family') {
      return smile;
    } else if (cat === 'drinking') {
      return beer;
    } else if (cat === 'love') {
      return heart;
    } else if (cat === 'deep') {
      return deep;
    } else if (cat === 'flexible') {
      return flexible;
    }
    return smile;
  }

  return (
    <div className="filter-overlay" onClick={onClose}>
      <div className="filter-panel" onClick={(e) => e.stopPropagation()}>
        <div className={styles.filterheader}>
          <h2>Filter games</h2>

          <button onClick={onClose}>Back</button>
        </div>

        {/* Number of players */}
        <h3>Number of players</h3>

        <p>{filters.players} players</p>

        <div className={styles.rangeslider}>
          <img src={person} alt="" />
          <input
            type="range"
            min="2"
            max="10"
            value={filters.players}
            onChange={(e) => onChange({ ...filters, players: Number(e.target.value) })}
          />
          <img src={person} alt="" />
          {filters.players >= 2 && <img src={person} alt="" />}
          {filters.players >= 3 && <img src={person} alt="" />}
          {filters.players >= 4 && <img src={person} alt="" />}
        </div>

        {/* Game duration */}
        <h3>Game duration</h3>

        <p>
          {filters.minTime} - {filters.maxTime} minutes
        </p>

        <div className={styles.rangeslider}>
          <input
            type="range"
            min="5"
            max="15"
            value={filters.minTime}
            onChange={(e) => onChange({ ...filters, minTime: Number(e.target.value) })}
          />
          <img src={clock} alt="" />
        </div>
        <div className={styles.rangeslider}>
          <input
            type="range"
            min="5"
            max="15"
            value={filters.maxTime}
            onChange={(e) => onChange({ ...filters, maxTime: Number(e.target.value) })}
          />
        </div>

        {/* Categories */}
        <h3>Categories</h3>

        <div className={styles.categorylist}>
          {categoryNames.map((cat) => (
            <label key={cat}>
              <input
                type="checkbox"
                checked={filters.categories[cat]}
                onChange={() => handleCategoryChange(cat)}
              />
              <img src={getImageSrcFromCategotyName(cat)} alt="" />
              {cat}
            </label>
          ))}
        </div>

        <div className={styles.filterbuttons}>
          <button onClick={handleReset}>Reset</button>
          <button onClick={onClose}>Klar</button>
        </div>
      </div>
    </div>
  );
}

export default FilterPanel;
