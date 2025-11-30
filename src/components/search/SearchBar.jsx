import React, { useState } from 'react';
import styles from './SearchBar.module.css';

const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState('');
    const [recentSearches, setRecentSearches] = useState(['Salt Bread', 'SungSimDang', 'Jeju']);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query);
            if (!recentSearches.includes(query)) {
                setRecentSearches([query, ...recentSearches].slice(0, 5));
            }
            setQuery('');
        }
    };

    return (
        <div className={styles.container}>
            <form onSubmit={handleSubmit} className={styles.form}>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search bakery, menu, or region..."
                    className={styles.input}
                />
                <button type="submit" className={styles.button}>🔍</button>
            </form>
            <div className={styles.recent}>
                <span className={styles.recentLabel}>Recent:</span>
                {recentSearches.map((term, index) => (
                    <button
                        key={index}
                        className={styles.recentTag}
                        onClick={() => onSearch(term)}
                    >
                        {term}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default SearchBar;
