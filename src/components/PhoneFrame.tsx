'use client';

import { ReactNode } from 'react';
import styles from './PhoneFrame.module.css';

interface PhoneFrameProps {
  children: ReactNode;
}

export default function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.phone}>
        {/* Physical buttons */}
        <div className={styles.silentSwitch} />
        <div className={styles.volumeUp} />
        <div className={styles.volumeDown} />
        <div className={styles.powerButton} />

        {/* Screen */}
        <div className={styles.screen}>
          {/* Dynamic Island */}
          <div className={styles.dynamicIsland}>
            <div className={styles.camera} />
          </div>

          {/* Status Bar */}
          <div className={styles.statusBar}>
            <div className={styles.statusLeft}>
              <span className={styles.time}>9:41</span>
            </div>
            <div className={styles.statusRight}>
              {/* Signal */}
              <svg className={styles.statusIcon} width="17" height="12" viewBox="0 0 17 12">
                <rect x="0" y="9" width="3" height="3" rx="0.5" fill="currentColor" />
                <rect x="4.5" y="6" width="3" height="6" rx="0.5" fill="currentColor" />
                <rect x="9" y="3" width="3" height="9" rx="0.5" fill="currentColor" />
                <rect x="13.5" y="0" width="3" height="12" rx="0.5" fill="currentColor" />
              </svg>
              {/* WiFi */}
              <svg className={styles.statusIcon} width="16" height="12" viewBox="0 0 16 12">
                <path d="M8 11.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" fill="currentColor" />
                <path d="M4.93 7.76a4.5 4.5 0 016.14 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <path d="M2.1 4.93a8 8 0 0111.8 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
              </svg>
              {/* Battery */}
              <div className={styles.battery}>
                <div className={styles.batteryBody}>
                  <div className={styles.batteryLevel} />
                </div>
                <div className={styles.batteryTip} />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className={styles.content}>
            {children}
          </div>

          {/* Home Indicator */}
          <div className={styles.homeIndicator}>
            <div className={styles.homeBar} />
          </div>
        </div>
      </div>
    </div>
  );
}
