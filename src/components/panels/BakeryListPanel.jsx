import React from 'react';
import styles from './BakeryListPanel.module.css';

const BakeryListPanel = ({ selectedRegion, bakeries }) => {
    const filteredBakeries = selectedRegion
        ? bakeries.filter(b => b.location === selectedRegion)
        : bakeries;

    return (
        <div className={styles.panel}>
            <h2 className={styles.title}>
                {selectedRegion ? `${selectedRegion} Bakeries` : 'All Bakeries'}
                <span className={styles.count}>{filteredBakeries.length}</span>
            </h2>

            <div className={styles.list}>
                {filteredBakeries.length > 0 ? (
                    filteredBakeries.map(bakery => (
                        <div key={bakery.id} className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h3 className={styles.bakeryName}>{bakery.name}</h3>
                                <span className={styles.rating}>⭐ {bakery.rating}</span>
                            </div>
                            <p className={styles.signature}>🍞 {bakery.signature}</p>
                            <div className={styles.stats}>
                                <span>💬 {bakery.reviewCount} reviews</span>
                                <span className={styles.growth}>🔥 {bakery.growthRate}% up</span>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className={styles.emptyState}>
                        <p>No bakeries found in this region yet!</p>
                        <p>Try selecting another region.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BakeryListPanel;
