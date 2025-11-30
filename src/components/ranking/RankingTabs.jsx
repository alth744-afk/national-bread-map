import React, { useState } from 'react';
import styles from './RankingTabs.module.css';

const RankingTabs = ({ rankings, onBakeryClick }) => {
    const [activeTab, setActiveTab] = useState('realtime');

    const tabs = [
        { id: 'realtime', label: 'Real-time 🔥' },
        { id: 'daily', label: 'Daily' },
        { id: 'weekly', label: 'Weekly' },
        { id: 'monthly', label: 'Monthly' },
    ];

    const currentRankings = rankings[activeTab] || [];

    return (
        <div className={styles.container}>
            <div className={styles.tabs}>
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className={styles.list}>
                {currentRankings.map((item, index) => (
                    <div
                        key={item.id}
                        className={styles.item}
                        onClick={() => onBakeryClick(item.location)}
                    >
                        <span className={`${styles.rank} ${index < 3 ? styles.topRank : ''}`}>
                            {index + 1}
                        </span>
                        <div className={styles.info}>
                            <div className={styles.nameRow}>
                                <span className={styles.name}>{item.name}</span>
                                {item.isHot && <span className={styles.hotIcon}>🔥</span>}
                            </div>
                            <span className={styles.signature}>{item.signature}</span>
                        </div>
                        <div className={styles.trend}>
                            {item.keyword_trend > 0 && (
                                <span className={styles.trendUp}>▲ {item.keyword_trend}</span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RankingTabs;
