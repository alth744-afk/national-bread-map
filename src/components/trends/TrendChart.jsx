import React from 'react';
import styles from './TrendChart.module.css';

const TrendChart = ({ trends }) => {
    const maxGrowth = Math.max(...trends.map(t => t.growth));

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>지금 뜨는 신규 빵집 🍞✨</h2>
            <div className={styles.chart}>
                {trends.map((item, index) => (
                    <div key={index} className={styles.barGroup}>
                        <div className={styles.barContainer}>
                            <div
                                className={styles.bar}
                                style={{
                                    height: `${(item.growth / maxGrowth) * 100}%`,
                                    backgroundColor: item.growth > 100 ? '#FF6B6B' : item.growth > 50 ? '#FFD93D' : '#6BCB77'
                                }}
                            >
                                <span className={styles.growthLabel}>{item.growth}%</span>
                            </div>
                        </div>
                        <span className={styles.label}>{item.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TrendChart;
