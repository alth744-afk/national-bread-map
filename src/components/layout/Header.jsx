import React from 'react';
import styles from './Header.module.css';

const Header = () => {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <h1 className={styles.title}>
                    <span className={styles.icon}>🍞</span>
                    전국 빵지도로 보는 올타임 빵맛집 & 실시간 빵 트렌드
                    <span className={styles.icon}>🥐</span>
                </h1>
            </div>
        </header>
    );
};

export default Header;
