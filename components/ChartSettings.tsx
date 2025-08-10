
import React, { useState } from 'react';
import styles from '../styles/TradingChart.module.css';

interface ChartSettingsProps {
  onSettingsChange: (settings: any) => void;
}

const ChartSettings: React.FC<ChartSettingsProps> = ({ onSettingsChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState({
    candleStyle: 'candle_solid',
    upColor: '#26a69a',
    downColor: '#ef5350',
    gridShow: true,
    crosshairShow: true,
    volumeShow: true,
    priceLineShow: true,
    lastPriceLineShow: true,
    candleTooltipShow: true,
    technicalIndicatorTooltipShow: true,
    overlayTooltipShow: true
  });

  const handleSettingChange = (key: string, value: any) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    onSettingsChange(newSettings);
  };

  return (
    <div className={styles.settingsContainer}>
      <button 
        className={styles.settingsButton}
        onClick={() => setIsOpen(!isOpen)}
      >
        ⚙️ Settings
      </button>
      
      {isOpen && (
        <div className={styles.settingsPanel}>
          <div className={styles.settingsHeader}>
            <h3>Chart Settings</h3>
            <button onClick={() => setIsOpen(false)}>×</button>
          </div>
          
          <div className={styles.settingsContent}>
            <div className={styles.settingGroup}>
              <label>Candle Style:</label>
              <select 
                value={settings.candleStyle}
                onChange={(e) => handleSettingChange('candleStyle', e.target.value)}
              >
                <option value="candle_solid">Solid</option>
                <option value="candle_stroke">Stroke</option>
                <option value="ohlc">OHLC</option>
                <option value="area">Area</option>
                <option value="line">Line</option>
              </select>
            </div>

            <div className={styles.settingGroup}>
              <label>Up Color:</label>
              <input 
                type="color" 
                value={settings.upColor}
                onChange={(e) => handleSettingChange('upColor', e.target.value)}
              />
            </div>

            <div className={styles.settingGroup}>
              <label>Down Color:</label>
              <input 
                type="color" 
                value={settings.downColor}
                onChange={(e) => handleSettingChange('downColor', e.target.value)}
              />
            </div>

            <div className={styles.settingGroup}>
              <label>
                <input 
                  type="checkbox" 
                  checked={settings.gridShow}
                  onChange={(e) => handleSettingChange('gridShow', e.target.checked)}
                />
                Show Grid
              </label>
            </div>

            <div className={styles.settingGroup}>
              <label>
                <input 
                  type="checkbox" 
                  checked={settings.crosshairShow}
                  onChange={(e) => handleSettingChange('crosshairShow', e.target.checked)}
                />
                Show Crosshair
              </label>
            </div>

            <div className={styles.settingGroup}>
              <label>
                <input 
                  type="checkbox" 
                  checked={settings.volumeShow}
                  onChange={(e) => handleSettingChange('volumeShow', e.target.checked)}
                />
                Show Volume
              </label>
            </div>

            <div className={styles.settingGroup}>
              <label>
                <input 
                  type="checkbox" 
                  checked={settings.priceLineShow}
                  onChange={(e) => handleSettingChange('priceLineShow', e.target.checked)}
                />
                Show Price Line
              </label>
            </div>

            <div className={styles.settingGroup}>
              <label>
                <input 
                  type="checkbox" 
                  checked={settings.candleTooltipShow}
                  onChange={(e) => handleSettingChange('candleTooltipShow', e.target.checked)}
                />
                Show Candle Tooltip
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChartSettings;
