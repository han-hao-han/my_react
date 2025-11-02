import {useEffect, useState} from 'react';
import ReactEcharts from 'echarts-for-react';
import * as echarts from 'echarts';
import {getChinaDataFromLocalFile, getChinaMapGeoJsonFromLocalFile} from "../utils/MapDataUtil.tsx";
import {Backdrop, CircularProgress} from "@mui/material";
import {useTheme} from "../context/ThemeContext.tsx";
import Box from "@mui/material/Box";
import {useDrawerContext} from "../context/DrawerContext.tsx";
import {useAppBarContext} from "../context/AppBarContext.tsx";

// import BtnGraph from "../components/BtnGraph.tsx";

interface TooltipParams {
    name: string;
    data?: {
        value?: number;
    };
}

function MapPage() {
    const {leftDrawer} = useDrawerContext();
    const {appBarHeight} = useAppBarContext();
    const {mode, toggleTheme} = useTheme();


    const [geoJson, setGeoJson] = useState(null);
    const [chinaData, setChinaData] = useState(null);
    const [maxValue, setMaxValue] = useState(0);
    const minValue = 0;

    const fetchChinaGeoJson = async () => {
        const chinaMapGeoJSON = await getChinaMapGeoJsonFromLocalFile();
        echarts.registerMap('china', chinaMapGeoJSON);
        setGeoJson(chinaMapGeoJSON);
    };

    const fetchChinaData = async () => {
        const chinaData = await getChinaDataFromLocalFile();
        // const chinaData = await getChinaDataFromAPI();
        setChinaData(chinaData);
        setMaxValue(Math.max(...chinaData.map(item => item.value)));
    };

    useEffect(() => {
        fetchChinaGeoJson();
        fetchChinaData();
    }, []);

    const refreshMap = async () => {
        await fetchChinaData();
    };

    const option = {
        title: {
            text: "地图统计图",
            left: "center",
            textStyle: {
                // color: mode === 'light' ? "#000000": "#ffffff"
            }
        },
        tooltip: {
            // 提示框
            trigger: "item",
            showDelay: 0,
            transitionDuration: 0.2,
            formatter: function (params: TooltipParams) {
                const data = params.data ?? {};
                const value = data.value ?? 0;
                return `${params.name}<br/>
              数量: ${value}`;
            }
        },
        visualMap: {
            // 视觉映射组件
            type: "continuous",
            top: "bottom",
            left: leftDrawer.open ? leftDrawer.expandedWidth + 20 : leftDrawer.collapsedWidth + 20,
            min: minValue,
            max: maxValue,
            inRange: {
                color: [
                    "#e5f7ff",
                    "#096dd9"
                ],
            },
            text: [`${maxValue}`, 0],
            textStyle: {
                color: mode === 'light' ? "#000000" : "#ffffff"
            },
            calculable: true,
            realtime: true,
            itemWidth: 20,
            itemHeight: 160,
            align: 'auto',
            hoverLink: true,
            handleStyle: {
                borderCap: 'round'
            }
        },
        // toolbox: {
        //     // 工具导航
        //     show: true,
        //     orient: 'vertical',
        //     left: "right",
        //     top: "center",
        //     feature: {
        //         // dataView: { readOnly: false },
        //         restore: {},
        //         saveAsImage: {}
        //     }
        // },
        series: [
            {
                name: 'China',
                type: 'map',
                map: 'china',
                roam: true,

                label: {
                    show: true, //显示省市名称
                    position: [1, 100], // 相对的百分比
                    fontSize: 10,
                    offset: [2, 0],
                    align: "center"
                },
                itemStyle: {
                    // areaColor: mode === 'light' ? "#ffffff": "#000000" // 地图图形颜色
                },
                zoom: 1.2,
                scaleLimit: {
                    max: 5,
                    min: 1.2 // 设置默认缩放效果
                },
                data: chinaData
            }
        ]
    };

    var contrastColor = '#B9B8CE';
    var backgroundColor = '#090a0b';
    var axisCommon = function () {
        return {
            axisLine: {
                lineStyle: {
                    color: contrastColor
                }
            },
            splitLine: {
                lineStyle: {
                    color: '#484753'
                }
            },
            splitArea: {
                areaStyle: {
                    color: ['rgba(255,255,255,0.02)', 'rgba(255,255,255,0.05)']
                }
            },
            minorSplitLine: {
                lineStyle: {
                    color: '#20203B'
                }
            }
        };
    };

    var colorPalette = [
        '#4992ff',
        '#7cffb2',
        '#fddd60',
        '#ff6e76',
        '#58d9f9',
        '#05c091',
        '#ff8a45',
        '#8d48e3',
        '#dd79ff'
    ];
    var theme = {
        darkMode: true,

        color: colorPalette,
        backgroundColor: backgroundColor,
        axisPointer: {
            lineStyle: {
                color: '#817f91'
            },
            crossStyle: {
                color: '#817f91'
            },
            label: {
                // TODO Contrast of label backgorundColor
                color: '#fff'
            }
        },
        legend: {
            textStyle: {
                color: contrastColor
            }
        },
        textStyle: {
            color: contrastColor
        },
        title: {
            textStyle: {
                color: '#EEF1FA'
            },
            subtextStyle: {
                color: '#B9B8CE'
            }
        },
        toolbox: {
            iconStyle: {
                borderColor: contrastColor
            }
        },
        dataZoom: {
            borderColor: '#71708A',
            textStyle: {
                color: contrastColor
            },
            brushStyle: {
                color: 'rgba(135,163,206,0.3)'
            },
            handleStyle: {
                color: '#353450',
                borderColor: '#C5CBE3'
            },
            moveHandleStyle: {
                color: '#B0B6C3',
                opacity: 0.3
            },
            fillerColor: 'rgba(135,163,206,0.2)',
            emphasis: {
                handleStyle: {
                    borderColor: '#91B7F2',
                    color: '#4D587D'
                },
                moveHandleStyle: {
                    color: '#636D9A',
                    opacity: 0.7
                }
            },
            dataBackground: {
                lineStyle: {
                    color: '#71708A',
                    width: 1
                },
                areaStyle: {
                    color: '#71708A'
                }
            },
            selectedDataBackground: {
                lineStyle: {
                    color: '#87A3CE'
                },
                areaStyle: {
                    color: '#87A3CE'
                }
            }
        },
        visualMap: {
            textStyle: {
                color: contrastColor
            }
        },
        timeline: {
            lineStyle: {
                color: contrastColor
            },
            label: {
                color: contrastColor
            },
            controlStyle: {
                color: contrastColor,
                borderColor: contrastColor
            }
        },
        calendar: {
            itemStyle: {
                color: backgroundColor
            },
            dayLabel: {
                color: contrastColor
            },
            monthLabel: {
                color: contrastColor
            },
            yearLabel: {
                color: contrastColor
            }
        },
        timeAxis: axisCommon(),
        logAxis: axisCommon(),
        valueAxis: axisCommon(),
        categoryAxis: axisCommon(),

        line: {
            symbol: 'circle'
        },
        graph: {
            color: colorPalette
        },
        gauge: {
            title: {
                color: contrastColor
            }
        },
        candlestick: {
            itemStyle: {
                color: '#FD1050',
                color0: '#0CF49B',
                borderColor: '#FD1050',
                borderColor0: '#0CF49B'
            }
        }
    };

    theme.categoryAxis.splitLine.show = false;
    echarts.registerTheme('dark', theme);

    return (
        <Box sx={{
            position: 'absolute', top: appBarHeight, left: leftDrawer.collapsedWidth,
            right: 0, bottom: 0,
        }}>
            {!geoJson || !chinaData ?
                (
                    <Backdrop
                        sx={{color: '#ffffff', zIndex: (theme) => theme.zIndex.drawer + 1}}
                        open={true}>
                        <CircularProgress color="inherit"/>
                    </Backdrop>
                ) : (
                    <>
                        <ReactEcharts
                            option={option}
                            // theme={mode}
                            style={{height: '100%', width: '100%'}}
                        />
                    </>
                )
            }
        </Box>
    );
};

export default MapPage;