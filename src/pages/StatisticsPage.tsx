import {Grid, Slider} from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import {useDrawerContext} from "../context/DrawerContext.tsx";
import {useAppBarContext} from "../context/AppBarContext.tsx";
import AssessmentIcon from '@mui/icons-material/Assessment';
import {useState} from "react";
import StatisticsCard from "../components/StatisticsCard.tsx";
import StatisticcsDialog from "../components/StatisticcsDialog.tsx";
import {getChartsData} from "../datas/ChartsData.tsx";
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';


function StatisticsPage() {
    const {leftDrawer} = useDrawerContext();
    const {appBarHeight} = useAppBarContext();
    const [dialogOpen, setDialogOpen] = useState(false);
    const [focusedChart, setFocusedChart] = useState(null);
    const [numRowIems, setNumRowIems] = useState(2);

    const handleOpenDialog = (title, description, chart, select) => {
        setFocusedChart({title, description, chart, select});
        setDialogOpen(true);
    };

    const handleCloseDialog = () => {
        setDialogOpen(false);
        setFocusedChart(null);
    };

    const handleSliderChange = (event, value) => {
        setNumRowIems(value);
    };

    const marks = [
        {
            value: 1,
            label: '1',
        },
        {
            value: 2,
            label: '2',
        },
        {
            value: 3,
            label: '3',
        },
    ];

    interface TabPanelProps {
        children?: React.ReactNode;
        index: number;
        value: number;
    }

    function CustomTabPanel(props: TabPanelProps) {
        const {children, value, index, ...other} = props;

        return (
            <Grid container sx={{padding: 0, margin: 0, width: '100%'}} alignItems="stretch"
                  spacing={2}
                  role="tabpanel"
                  hidden={value !== index}
                  id={`simple-tabpanel-${index}`}
                  aria-labelledby={`simple-tab-${index}`}
                  {...other}
            >
                {value === index && children}
            </Grid>
        );
    }

    const [currentTab, setCurrentTab] = useState(0)

    const handleTabsChange = (event: React.SyntheticEvent, newValue: number) => {
        setCurrentTab(newValue);
    };


    return (
        <Box sx={{
            position: 'absolute',
            top: appBarHeight,
            left: leftDrawer.collapsedWidth,
            right: 0,
            bottom: 0,
            overflow: 'auto'
        }}>
            <Grid container sx={{padding: 0, margin: 0, width: '100%'}} alignItems="stretch"
                  spacing={2}>
                <Grid item xs={12}>
                    <Grid
                        container
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Grid item>
                            <Typography variant="h4" sx={{display: 'flex', alignItems: 'center'}}>
                                <AssessmentIcon sx={{marginRight: 2}} fontSize='large'/>
                                数据统计
                            </Typography>
                        </Grid>
                        <Grid item sx={{marginRight: 5}}>
                            <Grid
                                container
                                direction="column"
                                justifyContent="center"
                                alignItems="flex-start"
                            >
                                <Grid item><Typography id="input-slider" gutterBottom>
                                    统计图数量 / 行
                                </Typography></Grid>
                                <Grid item>
                                    <Slider sx={{width: 200}} aria-label="Small steps"
                                            defaultValue={numRowIems}
                                            onChange={handleSliderChange}
                                            step={1}
                                            marks={marks}
                                            min={1}
                                            max={3}
                                            valueLabelDisplay="auto"></Slider>
                                </Grid>
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>
                <Grid item xs={12}>
                    <Tabs value={currentTab} onChange={handleTabsChange} aria-label="basic tabs example">
                        <Tab label="Top数量统计"/>
                        <Tab label="合作次数统计"/>
                        <Tab label="使用次数统计"/>
                    </Tabs>
                </Grid>
                <CustomTabPanel value={currentTab} index={0}>
                    {getChartsData().map((chart, index) => (
                        <Grid item xs={12 / numRowIems}>
                            <StatisticsCard
                                key={chart.id}
                                title={chart.title}
                                select={chart.select ? chart.select : null}
                                chart={chart.component}
                                onClick={() => handleOpenDialog(chart.title, chart.description, chart.component, chart.select ? chart.select : null)}
                            />
                        </Grid>
                    ))}
                </CustomTabPanel>
                <CustomTabPanel value={currentTab} index={1}>
                    {getChartsData().map((chart, index) => (
                        index > 1 &&
                        <Grid item xs={12 / numRowIems}>
                            <StatisticsCard
                                key={chart.id}
                                title={chart.title}
                                select={chart.select ? chart.select : null}
                                chart={chart.component}
                                onClick={() => handleOpenDialog(chart.title, chart.description, chart.component, chart.select ? chart.select : null)}
                            />
                        </Grid>
                    ))}
                </CustomTabPanel>
            </Grid>
            <StatisticcsDialog item={focusedChart} open={dialogOpen} onClose={handleCloseDialog}/>
        </Box>
    );
}

export default StatisticsPage;