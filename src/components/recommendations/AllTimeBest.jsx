import React from 'react';
import styles from './AllTimeBest.module.css';

const AllTimeBest = ({ bakeries }) => {
    // Mock logic to get top rated
    const bestBakeries = [...bakeries].sort((a, b) => b.rating - a.rating).slice(0, 3);

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>
                <span className={styles.badge}>Bread Lover's Pick</span>
                All-time Best 🏆
            </h2>
            <div className={styles.grid}>
                {bestBakeries.map(bakery => (
                    <div key={bakery.id} className={styles.card}>
                        <div className={styles.imagePlaceholder}>
                            {/* In real app, use bakery.imageUrl */}
                            <span>{bakery.name}</span>
                        </div>
                        <div className={styles.info}>
                            <h3 className={styles.name}>{bakery.name}</h3>
                            <p className={styles.location}>{bakery.location}</p>
                            <p className={styles.signature}>{bakery.signature}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AllTimeBest;
