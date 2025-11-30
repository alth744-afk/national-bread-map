import React, { useState } from 'react';
import styles from './MapArea.module.css';

const regions = [
    { id: 'seoul', name: 'Seoul', cx: 150, cy: 100, r: 30, color: '#FFB7B2' },
    { id: 'gyeonggi', name: 'Gyeonggi', cx: 150, cy: 100, r: 55, color: '#FFDAC1', stroke: true },
    { id: 'gangwon', name: 'Gangwon', cx: 230, cy: 80, r: 40, color: '#E2F0CB' },
    { id: 'chungbuk', name: 'Chungbuk', cx: 180, cy: 160, r: 25, color: '#B5EAD7' },
    { id: 'chungnam', name: 'Chungnam', cx: 120, cy: 170, r: 30, color: '#C7CEEA' },
    { id: 'daejeon', name: 'Daejeon', cx: 150, cy: 190, r: 15, color: '#FF9AA2' },
    { id: 'jeonbuk', name: 'Jeonbuk', cx: 130, cy: 230, r: 30, color: '#FFB7B2' },
    { id: 'jeonnam', name: 'Jeonnam', cx: 110, cy: 290, r: 35, color: '#FFDAC1' },
    { id: 'gwangju', name: 'Gwangju', cx: 110, cy: 270, r: 15, color: '#E2F0CB' },
    { id: 'gyeongbuk', name: 'Gyeongbuk', cx: 220, cy: 190, r: 45, color: '#B5EAD7' },
    { id: 'daegu', name: 'Daegu', cx: 210, cy: 210, r: 15, color: '#C7CEEA' },
    { id: 'gyeongnam', name: 'Gyeongnam', cx: 200, cy: 270, r: 35, color: '#FF9AA2' },
    { id: 'busan', name: 'Busan', cx: 240, cy: 280, r: 20, color: '#FFB7B2' },
    { id: 'ulsan', name: 'Ulsan', cx: 250, cy: 240, r: 15, color: '#FFDAC1' },
    { id: 'jeju', name: 'Jeju', cx: 120, cy: 380, r: 25, color: '#E2F0CB' },
];

const MapArea = ({ onRegionSelect, selectedRegion }) => {
    return (
        <div className={styles.mapContainer}>
            <svg viewBox="0 0 350 450" className={styles.mapSvg}>
                {/* Decorative Background Elements */}
                <circle cx="50" cy="50" r="10" fill="#FFD700" opacity="0.2" />
                <circle cx="300" cy="400" r="20" fill="#87CEEB" opacity="0.2" />

                {regions.map((region) => (
                    <g
                        key={region.id}
                        onClick={() => onRegionSelect(region.name)}
                        className={`${styles.regionGroup} ${selectedRegion === region.name ? styles.active : ''}`}
                    >
                        {region.stroke ? (
                            <circle
                                cx={region.cx}
                                cy={region.cy}
                                r={region.r}
                                fill="none"
                                stroke={region.color}
                                strokeWidth="20"
                                className={styles.regionShape}
                            />
                        ) : (
                            <circle
                                cx={region.cx}
                                cy={region.cy}
                                r={region.r}
                                fill={region.color}
                                className={styles.regionShape}
                            />
                        )}
                        <text
                            x={region.cx}
                            y={region.cy}
                            dy=".3em"
                            textAnchor="middle"
                            className={styles.regionLabel}
                        >
                            {region.name}
                        </text>
                    </g>
                ))}
            </svg>
            <div className={styles.instruction}>
                Click a region to explore bakeries! 👆
            </div>
        </div>
    );
};

export default MapArea;
