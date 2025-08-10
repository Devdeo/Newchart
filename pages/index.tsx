
import React, { useEffect, useRef, useState } from 'react';
import { init, dispose, Chart } from 'klinecharts';
import { ChromePicker } from 'react-color';
import ChartSettings from '../components/ChartSettings';
import IndicatorsPanel from '../components/IndicatorsPanel';
import styles from '../styles/TradingChart.module.css';

interface Indicator {
  name: string;
  calcParams: number[];
  precision: number;
  plots: any[];
  shouldOhlc: boolean;
  shouldFormatBigNumber: boolean;
  visible: boolean;
  zLevel: number;
  extendData: any;
  series: string;
  figures: any[];
  minValue: number;
  maxValue: number;
  styles: any;
  calc: (dataList: any[], indicator: any) => any[];
}

const TradingChart: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<Chart | null>(null);
  const [selectedDrawTool, setSelectedDrawTool] = useState<string>('');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [currentColor, setCurrentColor] = useState('#1890ff');
  const [selectedIndicator, setSelectedIndicator] = useState<string>('');
  const [chartStyle, setChartStyle] = useState('candle_solid');
  const [timeframe, setTimeframe] = useState('1H');
  const [activeIndicators, setActiveIndicators] = useState<string[]>([]);
  const [symbolSearchOpen, setSymbolSearchOpen] = useState(false);
  const [currentSymbol, setCurrentSymbol] = useState('BTCUSDT');

  // Sample candlestick data
  const generateSampleData = () => {
    const data = [];
    let timestamp = Date.now() - 86400000 * 200; // 200 days ago
    let close = 50000;
    
    for (let i = 0; i < 200; i++) {
      const open = close;
      const high = open + Math.random() * 2000;
      const low = open - Math.random() * 2000;
      close = low + Math.random() * (high - low);
      const volume = Math.random() * 1000000;
      
      data.push({
        timestamp,
        open: parseFloat(open.toFixed(2)),
        high: parseFloat(high.toFixed(2)),
        low: parseFloat(low.toFixed(2)),
        close: parseFloat(close.toFixed(2)),
        volume: parseFloat(volume.toFixed(0))
      });
      
      timestamp += 3600000; // 1 hour
    }
    return data;
  };

  const initChart = () => {
    if (chartRef.current && !chartInstance.current) {
      chartInstance.current = init(chartRef.current, {
        styles: {
          grid: {
            show: true,
            horizontal: {
              show: true,
              size: 1,
              color: '#393939',
              style: 'solid'
            },
            vertical: {
              show: true,
              size: 1,
              color: '#393939',
              style: 'solid'
            }
          },
          candle: {
            type: 'candle_solid',
            bar: {
              upColor: '#26a69a',
              downColor: '#ef5350',
              noChangeColor: '#888888'
            },
            tooltip: {
              showRule: 'always',
              showType: 'standard',
              labels: ['T: ', 'O: ', 'C: ', 'H: ', 'L: ', 'V: '],
              values: null,
              defaultValue: 'n/a',
              rect: {
                paddingLeft: 0,
                paddingRight: 0,
                paddingTop: 0,
                paddingBottom: 6,
                offsetLeft: 8,
                offsetTop: 8,
                offsetRight: 8,
                offsetBottom: 8,
                borderRadius: 4,
                borderSize: 1,
                borderColor: '#3f4254',
                color: '#1e1e1e'
              },
              text: {
                size: 12,
                family: 'Helvetica Neue',
                weight: 'normal',
                color: '#d9d9d9',
                marginLeft: 8,
                marginTop: 6,
                marginRight: 8,
                marginBottom: 0
              }
            }
          },
          technicalIndicator: {
            margin: {
              top: 0.2,
              bottom: 0.1
            },
            bar: {
              upColor: '#26a69a',
              downColor: '#ef5350',
              noChangeColor: '#888888'
            },
            line: {
              size: 1,
              colors: ['#FF9600', '#9D65C9', '#2196F3', '#E11D74', '#01C5C4']
            },
            circle: {
              upColor: '#26a69a',
              downColor: '#ef5350',
              noChangeColor: '#888888'
            }
          },
          xAxis: {
            show: true,
            height: null,
            axisLine: {
              show: true,
              color: '#888888',
              size: 1
            },
            tickText: {
              show: true,
              color: '#D9D9D9',
              size: 12,
              family: 'Helvetica Neue',
              weight: 'normal',
              marginStart: 4,
              marginEnd: 4
            },
            tickLine: {
              show: true,
              size: 1,
              length: 3,
              color: '#888888'
            }
          },
          yAxis: {
            show: true,
            width: null,
            position: 'right',
            type: 'normal',
            inside: false,
            reverse: false,
            axisLine: {
              show: true,
              color: '#888888',
              size: 1
            },
            tickText: {
              show: true,
              color: '#D9D9D9',
              size: 12,
              family: 'Helvetica Neue',
              weight: 'normal',
              marginStart: 4,
              marginEnd: 4
            },
            tickLine: {
              show: true,
              size: 1,
              length: 3,
              color: '#888888'
            }
          },
          separator: {
            size: 1,
            color: '#888888',
            fill: true,
            activeBackgroundColor: 'rgba(230, 230, 230, .15)'
          },
          crosshair: {
            show: true,
            horizontal: {
              show: true,
              line: {
                show: true,
                style: 'dash',
                dashValue: [4, 2],
                size: 1,
                color: '#888888'
              },
              text: {
                show: true,
                color: '#D9D9D9',
                size: 12,
                family: 'Helvetica Neue',
                weight: 'normal',
                paddingLeft: 2,
                paddingRight: 2,
                paddingTop: 2,
                paddingBottom: 2,
                borderSize: 1,
                borderColor: '#505050',
                borderRadius: 2,
                backgroundColor: '#505050'
              }
            },
            vertical: {
              show: true,
              line: {
                show: true,
                style: 'dash',
                dashValue: [4, 2],
                size: 1,
                color: '#888888'
              },
              text: {
                show: true,
                color: '#D9D9D9',
                size: 12,
                family: 'Helvetica Neue',
                weight: 'normal',
                paddingLeft: 2,
                paddingRight: 2,
                paddingTop: 2,
                paddingBottom: 2,
                borderSize: 1,
                borderColor: '#505050',
                borderRadius: 2,
                backgroundColor: '#505050'
              }
            }
          }
        }
      });

      // Add sample data
      const sampleData = generateSampleData();
      chartInstance.current.applyNewData(sampleData);

      // Create volume pane
      chartInstance.current.createTechnicalIndicator('VOL', false, { id: 'volume_pane' });
    }
  };

  useEffect(() => {
    initChart();
    
    return () => {
      if (chartInstance.current) {
        dispose(chartRef.current!);
        chartInstance.current = null;
      }
    };
  }, []);

  const indicators = [
    'MA', 'EMA', 'SMA', 'BOLL', 'MACD', 'RSI', 'KDJ', 'CCI', 'WR', 'MTM',
    'DMI', 'DMA', 'TRIX', 'BRAR', 'VR', 'OBV', 'PVT', 'ROC', 'HV', 'EMV',
    'SAR', 'STC', 'SMI', 'SOBV', 'PSY'
  ];

  const drawingTools = [
    'segment', 'ray', 'line', 'arrow', 'curve', 'rect', 'polygon', 'circle',
    'arc', 'text', 'note', 'tag', 'horizontalRayLine', 'horizontalSegment',
    'verticalRayLine', 'verticalSegment', 'crossLine', 'priceLine', 'priceChannelLine',
    'parallelStraightLine', 'fibonacciLine'
  ];

  const candleStyles = [
    { value: 'candle_solid', label: 'Candle Solid' },
    { value: 'candle_stroke', label: 'Candle Stroke' },
    { value: 'candle_up_stroke', label: 'Candle Up Stroke' },
    { value: 'candle_down_stroke', label: 'Candle Down Stroke' },
    { value: 'ohlc', label: 'OHLC' },
    { value: 'area', label: 'Area' },
    { value: 'line', label: 'Line' }
  ];

  const timeframes = ['1m', '5m', '15m', '30m', '1H', '4H', '1D', '1W', '1M'];

  const addIndicator = (indicatorName: string, params?: any) => {
    if (chartInstance.current) {
      chartInstance.current.createTechnicalIndicator(indicatorName, true, params ? { calcParams: params } : undefined);
      setActiveIndicators(prev => [...prev, indicatorName]);
    }
    setSelectedIndicator('');
  };

  const removeIndicator = (indicatorName: string) => {
    if (chartInstance.current) {
      chartInstance.current.removeTechnicalIndicator(indicatorName);
      setActiveIndicators(prev => prev.filter(ind => ind !== indicatorName));
    }
  };

  const removeAllIndicators = () => {
    if (chartInstance.current) {
      chartInstance.current.removeTechnicalIndicator();
      setActiveIndicators([]);
    }
  };

  const handleSettingsChange = (settings: any) => {
    if (chartInstance.current) {
      chartInstance.current.setStyles({
        candle: {
          type: settings.candleStyle,
          bar: {
            upColor: settings.upColor,
            downColor: settings.downColor
          }
        },
        grid: {
          show: settings.gridShow
        },
        crosshair: {
          show: settings.crosshairShow
        }
      });
    }
  };

  const symbols = [
    'BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'ADAUSDT', 'DOTUSDT',
    'XRPUSDT', 'LINKUSDT', 'LTCUSDT', 'BCHUSDT', 'XLMUSDT'
  ];

  const setDrawingTool = (tool: string) => {
    if (chartInstance.current) {
      chartInstance.current.createOverlay(tool);
    }
    setSelectedDrawTool(tool);
  };

  const clearDrawings = () => {
    if (chartInstance.current) {
      chartInstance.current.removeOverlay();
    }
  };

  const changeChartStyle = (style: string) => {
    if (chartInstance.current) {
      chartInstance.current.setStyles({
        candle: {
          type: style
        }
      });
    }
    setChartStyle(style);
  };

  const toggleGrid = () => {
    if (chartInstance.current) {
      chartInstance.current.setStyles({
        grid: {
          show: !chartInstance.current.getStyles().grid.show
        }
      });
    }
  };

  const toggleCrosshair = () => {
    if (chartInstance.current) {
      chartInstance.current.setStyles({
        crosshair: {
          show: !chartInstance.current.getStyles().crosshair.show
        }
      });
    }
  };

  const zoomIn = () => {
    if (chartInstance.current) {
      chartInstance.current.zoomAtCoordinate(0.1, { x: 0, y: 0 });
    }
  };

  const zoomOut = () => {
    if (chartInstance.current) {
      chartInstance.current.zoomAtCoordinate(-0.1, { x: 0, y: 0 });
    }
  };

  const resetZoom = () => {
    if (chartInstance.current) {
      chartInstance.current.zoomAtCoordinate(0, { x: 0, y: 0 }, true);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarSection}>
          <label>Symbol:</label>
          <div className={styles.symbolSearch}>
            <input 
              type="text" 
              value={currentSymbol}
              onChange={(e) => setCurrentSymbol(e.target.value)}
              onFocus={() => setSymbolSearchOpen(true)}
              className={styles.symbolInput} 
            />
            {symbolSearchOpen && (
              <div className={styles.symbolDropdown}>
                {symbols.filter(symbol => 
                  symbol.toLowerCase().includes(currentSymbol.toLowerCase())
                ).map(symbol => (
                  <div 
                    key={symbol}
                    className={styles.symbolOption}
                    onClick={() => {
                      setCurrentSymbol(symbol);
                      setSymbolSearchOpen(false);
                    }}
                  >
                    {symbol}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className={styles.toolbarSection}>
          <label>Timeframe:</label>
          <select 
            value={timeframe} 
            onChange={(e) => setTimeframe(e.target.value)}
            className={styles.select}
          >
            {timeframes.map(tf => (
              <option key={tf} value={tf}>{tf}</option>
            ))}
          </select>
        </div>

        <div className={styles.toolbarSection}>
          <label>Chart Style:</label>
          <select 
            value={chartStyle} 
            onChange={(e) => changeChartStyle(e.target.value)}
            className={styles.select}
          >
            {candleStyles.map(style => (
              <option key={style.value} value={style.value}>{style.label}</option>
            ))}
          </select>
        </div>

        <div className={styles.toolbarSection}>
          <IndicatorsPanel 
            onAddIndicator={addIndicator}
            onRemoveIndicator={removeIndicator}
            activeIndicators={activeIndicators}
          />
        </div>

        <div className={styles.toolbarSection}>
          <label>Drawing Tools:</label>
          <select 
            value={selectedDrawTool} 
            onChange={(e) => setDrawingTool(e.target.value)}
            className={styles.select}
          >
            <option value="">Select Tool</option>
            {drawingTools.map(tool => (
              <option key={tool} value={tool}>{tool.replace(/([A-Z])/g, ' $1').trim()}</option>
            ))}
          </select>
          <button onClick={clearDrawings} className={styles.button}>
            Clear Drawings
          </button>
        </div>

        <div className={styles.toolbarSection}>
          <button onClick={() => setShowColorPicker(!showColorPicker)} className={styles.colorButton}>
            Color
          </button>
          {showColorPicker && (
            <div className={styles.colorPicker}>
              <ChromePicker 
                color={currentColor}
                onChange={(color) => setCurrentColor(color.hex)}
              />
            </div>
          )}
        </div>

        <div className={styles.toolbarSection}>
          <button onClick={toggleGrid} className={styles.button}>Grid</button>
          <button onClick={toggleCrosshair} className={styles.button}>Crosshair</button>
        </div>

        <div className={styles.toolbarSection}>
          <button onClick={zoomIn} className={styles.button}>+</button>
          <button onClick={zoomOut} className={styles.button}>-</button>
          <button onClick={resetZoom} className={styles.button}>Reset</button>
        </div>

        <div className={styles.toolbarSection}>
          <ChartSettings onSettingsChange={handleSettingsChange} />
        </div>

        <div className={styles.quickActions}>
          <button onClick={toggleGrid} className={styles.quickAction}>Grid</button>
          <button onClick={toggleCrosshair} className={styles.quickAction}>Crosshair</button>
          <button 
            className={`${styles.quickAction} ${chartStyle === 'candle_solid' ? styles.active : ''}`}
            onClick={() => changeChartStyle('candle_solid')}
          >
            Candles
          </button>
          <button 
            className={`${styles.quickAction} ${chartStyle === 'line' ? styles.active : ''}`}
            onClick={() => changeChartStyle('line')}
          >
            Line
          </button>
          <button 
            className={`${styles.quickAction} ${chartStyle === 'area' ? styles.active : ''}`}
            onClick={() => changeChartStyle('area')}
          >
            Area
          </button>
        </div>
      </div>

      <div className={styles.chartContainer}>
        <div ref={chartRef} className={styles.chart} />
      </div>

      <div className={styles.statusBar}>
        <div className={styles.statusItem}>
          <span>Symbol:</span>
          <span className={styles.statusValue}>{currentSymbol}</span>
        </div>
        <div className={styles.statusItem}>
          <span>O:</span>
          <span className={styles.statusValue}>50234.67</span>
        </div>
        <div className={styles.statusItem}>
          <span>H:</span>
          <span className={`${styles.statusValue} ${styles.statusUp}`}>52145.23</span>
        </div>
        <div className={styles.statusItem}>
          <span>L:</span>
          <span className={`${styles.statusValue} ${styles.statusDown}`}>49876.54</span>
        </div>
        <div className={styles.statusItem}>
          <span>C:</span>
          <span className={`${styles.statusValue} ${styles.statusUp}`}>51234.89</span>
        </div>
        <div className={styles.statusItem}>
          <span>Vol:</span>
          <span className={styles.statusValue}>1,234,567</span>
        </div>
        <div className={styles.statusItem}>
          <span>Change:</span>
          <span className={`${styles.statusValue} ${styles.statusUp}`}>+2.34%</span>
        </div>
      </div>
    </div>
  );
};

export default TradingChart;
