import {ForceGraph3D} from "react-force-graph";
import {useTheme} from "../context/ThemeContext.tsx";
import {Paper, SpeedDial, SpeedDialAction} from "@mui/material";
import Box from "@mui/material/Box";
import {useDrawerContext} from "../context/DrawerContext.tsx";
import {useAppBarContext} from "../context/AppBarContext.tsx";
import {useEffect, useMemo, useRef, useState} from "react";
import SyncIcon from '@mui/icons-material/Sync';
import SyncDisabledIcon from '@mui/icons-material/SyncDisabled';
import MoreVertRoundedIcon from '@mui/icons-material/MoreVertRounded';
import FitScreenRoundedIcon from '@mui/icons-material/FitScreenRounded';
import {CSS2DObject, CSS2DRenderer} from 'three/examples/jsm/renderers/CSS2DRenderer';
import ListItemText from "@mui/material/ListItemText";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import CircleIcon from '@mui/icons-material/Circle';
import {styled} from "@mui/material/styles";
import {fetchNodeLinkDataFromFolder} from "../datas/ForceGraph3DData.tsx";


function genRandomTree(N = 1000, reverse = false) {
    return {
        nodes: [...Array(N).keys()].map(i => ({id: i, group: i % 10})),
        links: [...Array(N).keys()]
            .filter(id => id)
            .map(id => ({
                [reverse ? 'target' : 'source']: id,
                [reverse ? 'source' : 'target']: Math.round(Math.random() * (id - 1))
            }))
    };
}

function ForceGraph3DPage() {
    const {appBarHeight} = useAppBarContext();
    const {leftDrawer} = useDrawerContext();
    const {mode, toggleTheme} = useTheme();
    const graphRef = useRef();
    const [isRotating, setIsRotating] = useState(false);
    const [isControlPanelOpen, setIsControlPanelOpen] = useState(false);
    const [graphData, setGraphData] = useState();
    const [legendItems, setLegendItems] = useState()


    const toggleControlPanel = () => {
        setIsControlPanelOpen(!isControlPanelOpen);
    }

    useEffect(() => {
        const fetchData = async () => {
            const data = await fetchNodeLinkDataFromFolder("3d_graph_small_sample_data");
            setGraphData(data);
        };

        fetchData();
    }, []);


    // const graphData = useMemo(() => {
    //     console.log(fetchNodeLinkDataFromFolder("3d_graph_sample_data"));
    //     return fetchNodeLinkDataFromFolder("3d_graph_sample_data");
    // }, []);

    function fitGraphToScreen() {
        if (graphRef && graphRef.current) {
            graphRef.current.zoomToFit(800)
        }
    }

    // ---- Camera auto orbit ----
    const cameraOrbitDistance = 600;

    useEffect(() => {
        let angle = 0;
        let intervalId = null;

        if (isRotating) {
            intervalId = setInterval(() => {
                if (graphRef.current) {
                    graphRef.current.cameraPosition({
                        x: cameraOrbitDistance * Math.sin(angle),
                        z: cameraOrbitDistance * Math.cos(angle)
                    });
                    angle += Math.PI / 500;
                }
            }, 10);
        }

        return () => {
            if (intervalId) {
                clearInterval(intervalId);
            }
        };
    }, [isRotating]);

    const toggleRotation = () => {
        setIsRotating(prevState => !prevState);
    };
    // ---- Camera auto orbit ----

    const actions = [
        // {icon: <FileCopyIcon/>, name: 'Copy'},
        // {icon: <SaveIcon/>, name: 'Save'},
        {icon: <FitScreenRoundedIcon/>, name: '缩放视角', onClick: fitGraphToScreen},
        // {icon: <FitScreenRoundedIcon/>, name: 'toggle', onClick: toggleControlPanel},
        {
            icon: isRotating ? <SyncDisabledIcon/> : <SyncIcon/>,
            name: isRotating ? '暂停旋转视角' : '旋转视角',
            onClick: toggleRotation
        },
    ];

    const extraRenderers = [new CSS2DRenderer()];

    const legendData = [
        {label: "技术依据", color: "#a6cee3"},
        {label: "检测项目", color: "#1f78b4"},
        {label: "辐射温度计校准数据", color: "#b2df8a"},
        {label: "标准器", color: "#33a02c"},
        {label: "辐射温度计详细校准数据", color: "#FFFFCC"},
    ];

    const colors = {
        "技术依据": "#a6cee3",
        "检测项目": "#1f78b4",
        "辐射温度计校准数据": "#b2df8a",
        "标准器": "#33a02c",
        "辐射温度计详细校准数据": "#FFFFCC"
    }

    const CustomPaper = styled(Paper)`
        &::-webkit-scrollbar {
            width: 4px;
        }

        &::-webkit-scrollbar-thumb {
            background-color: #888;
            border-radius: 8px;
        }

        &::-webkit-scrollbar-thumb:hover {
            background-color: #555;
        }

        &::-webkit-scrollbar-track {
            background-color: #090a0b;
        }
    `;

    console.log(graphData)

    return (
        <Box sx={{
            position: 'absolute', top: appBarHeight, left: leftDrawer.collapsedWidth, right: 0, bottom: 0,
        }}>
            <ForceGraph3D
                extraRenderers={extraRenderers}
                ref={graphRef}
                graphData={graphData}
                height={window.innerHeight - appBarHeight}
                width={window.innerWidth - leftDrawer.collapsedWidth}
                showNavInfo={false}
                backgroundColor={mode === 'light' ? '#f0f2f5' : '#090a0b'}
                nodeAutoColorBy="domain"
                nodeColor={(node) => colors[node.domain]}
                nodeOpacity={1}
                nodeRelSize={8}
                nodeResolution={20}
                linkOpacity={1}
                linkColor={() => mode === 'light' ? 'rgba(9,10,11,0.5)' : 'rgba(240,242,245,0.5)'}
                linkWidth={1.5}
                nodeThreeObject={node => {
                    const nodeEl = document.createElement('div');
                    nodeEl.textContent = node.name;
                    nodeEl.style.color = mode === 'light' ? '#090a0b' : '#ffffff';
                    nodeEl.className = 'node-label';
                    nodeEl.style.fontSize = `10px`;
                    // Adjust position of the label to be below the node
                    const cssObject = new CSS2DObject(nodeEl);
                    // cssObject.position.set(0, -20, 0); // Adjust the Y position to move the label below the node
                    return cssObject;
                }}
                nodeThreeObjectExtend={true}
            />
            <SpeedDial
                ariaLabel="SpeedDial basic example"
                sx={{position: 'absolute', bottom: 16, right: 16}}
                icon={<MoreVertRoundedIcon style={{color: 'white'}}/>}
            >
                {actions.map((action) => (
                    <SpeedDialAction
                        key={action.name}
                        icon={action.icon}
                        tooltipTitle={action.name}
                        onClick={action.onClick ? action.onClick : undefined}
                    />
                ))}
            </SpeedDial>

            <CustomPaper elevation={0} sx={{
                position: 'absolute', left: 16, bottom: 16, backgroundColor: 'transparent', maxWidth: '250px',
                maxHeight: '300px',
                borderRadius: '10px',
                overflow: 'auto'
            }}
            >
                <List dense sx={{padding: 0}}>
                    {legendData.map((item, index) => (
                        <ListItem key={index} sx={{padding: '2px 10px'}}>
                            <ListItemIcon style={{minWidth: '30px'}}>
                                <CircleIcon style={{color: item.color}} fontSize="small"/>
                            </ListItemIcon>
                            <ListItemText primary={item.label}/>
                        </ListItem>
                    ))}
                </List>
            </CustomPaper>
            {/*<Drawer*/}
            {/*    open={true}*/}
            {/*    sx={{*/}
            {/*        width: 700,*/}
            {/*        flexShrink: 0,*/}
            {/*        display: isControlPanelOpen ? 'flex' : 'none',*/}
            {/*        '& .MuiDrawer-paper': {*/}
            {/*            width: 700,*/}
            {/*            boxSizing: 'border-box',*/}
            {/*            border: 'none',*/}
            {/*            zIndex: 1000,*/}
            {/*            backgroundColor: '#616161',*/}
            {/*        },*/}
            {/*        '&.MuiDrawer-root .MuiDrawer-paper': {marginTop: `${appBarHeight}px`}*/}
            {/*    }}*/}
            {/*    variant="permanent"*/}
            {/*    anchor="left"*/}
            {/*    elevation={0}*/}
            {/*>*/}
            {/*    <Typography>sdasdasds</Typography>*/}
            {/*</Drawer>*/}
        </Box>
    );
}

export default ForceGraph3DPage;