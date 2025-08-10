
import React, { useState } from 'react';
import styles from '../styles/TradingChart.module.css';

interface IndicatorsPanelProps {
  onAddIndicator: (indicator: string, params?: any) => void;
  onRemoveIndicator: (indicator: string) => void;
  activeIndicators: string[];
}

const IndicatorsPanel: React.FC<IndicatorsPanelProps> = ({ 
  onAddIndicator, 
  onRemoveIndicator, 
  activeIndicators 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('trend');

  const indicatorCategories = {
    trend: [
      { name: 'MA', label: 'Moving Average', params: [5, 10, 20, 60] },
      { name: 'EMA', label: 'Exponential Moving Average', params: [12, 26] },
      { name: 'SMA', label: 'Simple Moving Average', params: [14] },
      { name: 'BOLL', label: 'Bollinger Bands', params: [20, 2] },
      { name: 'SAR', label: 'Parabolic SAR', params: [2, 20] },
      { name: 'TRIX', label: 'TRIX', params: [14, 9] }
    ],
    momentum: [
      { name: 'RSI', label: 'Relative Strength Index', params: [14] },
      { name: 'MACD', label: 'MACD', params: [12, 26, 9] },
      { name: 'KDJ', label: 'KDJ', params: [9, 3, 3] },
      { name: 'CCI', label: 'Commodity Channel Index', params: [14] },
      { name: 'WR', label: 'Williams %R', params: [14] },
      { name: 'MTM', label: 'Momentum', params: [14, 9] },
      { name: 'ROC', label: 'Rate of Change', params: [12, 6] },
      { name: 'PSY', label: 'Psychological Line', params: [12, 6] }
    ],
    volume: [
      { name: 'VOL', label: 'Volume', params: [5, 10] },
      { name: 'OBV', label: 'On Balance Volume', params: [] },
      { name: 'PVT', label: 'Price Volume Trend', params: [] },
      { name: 'EMV', label: 'Ease of Movement', params: [14, 9] },
      { name: 'SOBV', label: 'Simple OBV', params: [] }
    ],
    volatility: [
      { name: 'HV', label: 'Historical Volatility', params: [14, 6] },
      { name: 'ATR', label: 'Average True Range', params: [14] }
    ],
    support: [
      { name: 'DMI', label: 'Directional Movement Index', params: [14, 6] },
      { name: 'DMA', label: 'Double Moving Average', params: [10, 50, 10] },
      { name: 'BRAR', label: 'BRAR', params: [26] },
      { name: 'VR', label: 'Volume Ratio', params: [26, 6] },
      { name: 'STC', label: 'Schaff Trend Cycle', params: [23, 10, 3] },
      { name: 'SMI', label: 'Stochastic Momentum Index', params: [13, 25, 2] }
    ]
  };

  return (
    <div className={styles.indicatorsContainer}>
      <button 
        className={styles.indicatorsButton}
        onClick={() => setIsOpen(!isOpen)}
      >
        📊 Indicators ({activeIndicators.length})
      </button>
      
      {isOpen && (
        <div className={styles.indicatorsPanel}>
          <div className={styles.indicatorsHeader}>
            <h3>Technical Indicators</h3>
            <button onClick={() => setIsOpen(false)}>×</button>
          </div>
          
          <div className={styles.indicatorsContent}>
            <div className={styles.categoryTabs}>
              {Object.keys(indicatorCategories).map(category => (
                <button
                  key={category}
                  className={`${styles.categoryTab} ${selectedCategory === category ? styles.active : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>

            <div className={styles.indicatorsList}>
              {indicatorCategories[selectedCategory as keyof typeof indicatorCategories].map(indicator => (
                <div key={indicator.name} className={styles.indicatorItem}>
                  <div className={styles.indicatorInfo}>
                    <span className={styles.indicatorName}>{indicator.label}</span>
                    <span className={styles.indicatorCode}>({indicator.name})</span>
                  </div>
                  <div className={styles.indicatorActions}>
                    {activeIndicators.includes(indicator.name) ? (
                      <button 
                        className={styles.removeButton}
                        onClick={() => onRemoveIndicator(indicator.name)}
                      >
                        Remove
                      </button>
                    ) : (
                      <button 
                        className={styles.addButton}
                        onClick={() => onAddIndicator(indicator.name, indicator.params)}
                      >
                        Add
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {activeIndicators.length > 0 && (
              <div className={styles.activeIndicators}>
                <h4>Active Indicators</h4>
                {activeIndicators.map(indicator => (
                  <div key={indicator} className={styles.activeIndicator}>
                    <span>{indicator}</span>
                    <button 
                      className={styles.removeButton}
                      onClick={() => onRemoveIndicator(indicator)}
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button 
                  className={styles.clearAllButton}
                  onClick={() => activeIndicators.forEach(ind => onRemoveIndicator(ind))}
                >
                  Clear All
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default IndicatorsPanel;
