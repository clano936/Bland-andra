import MultiRangeSlider from 'multi-range-slider-react';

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
      <div className={styles.filterpanel} onClick={(e) => e.stopPropagation()}>
        <div className={styles.filterheader}>
          <button type="button" onClick={onClose}>Stäng</button>
          <h2>Filtrera spel</h2>
        </div>

        {/* Number of players */}
        <h3>Antal spelare</h3>

        <p>{filters.players} spelare</p>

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
          {filters.players >= 3 && <img src={person} alt="" />}
          {filters.players >= 5 && <img src={person} alt="" />}
          {filters.players >= 7 && <img src={person} alt="" />}
          {filters.players >= 9 && <img src={person} alt="" />}
        </div>

        {/* Game duration */}
        <h3>Speltid</h3>

        <p>
          {filters.minTime} - {filters.maxTime} minuter
        </p>

        <div className={styles.rangeslider}>
          <img src={clock} alt="" style={{ marginLeft: '10px', marginBottom: '7px' }} />
          <MultiRangeSlider
            min={5}
            max={15}
            step={1}
            ruler={false}
            style={{ width: '50%', border: 'none', boxShadow: 'none' }}
            barInnerColor="#cf571a"
            barLeftColor="#cccccc"
            barRightColor="#cccccc"
            thumbLeftColor="#dec7c7"
            thumbRightColor="#dfdada"
            minValue={filters.minTime}
            maxValue={filters.maxTime}
            onInput={(e) => {
              onChange({ ...filters, minTime: e.minValue, maxTime: e.maxValue });
            }}
          />
        </div>

        {/* Categories */}
        <h3>Kategorier</h3>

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
          <button type="button" onClick={handleReset}>Reset</button>
          <button type="button" onClick={onClose}>Visa spel</button>
        </div>
      </div>
    </div>
  );
}

export default FilterPanel;
