import React, {useEffect, useMemo, useRef, useState} from 'react';
import {ForceGraph2D} from 'react-force-graph';
import * as d3 from 'd3';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
// import usePersistentState from "../components/storage/SessionStorage.tsx";
import FitScreenIcon from "@mui/icons-material/FitScreen";
import {useWindowSize} from "@react-hook/window-size";
import HideSourceIcon from "@mui/icons-material/HideSource";
// import BtnGraph from "../components/BtnGraph.tsx";
import {Box, SpeedDial, SpeedDialAction} from "@mui/material";
import {useAppBarContext} from "../context/AppBarContext.tsx";
import {useDrawerContext} from "../context/DrawerContext.tsx";
import {useTheme} from "../context/ThemeContext.tsx";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";
import FitScreenRoundedIcon from "@mui/icons-material/FitScreenRounded";
import SyncDisabledIcon from "@mui/icons-material/SyncDisabled";
import SyncIcon from "@mui/icons-material/Sync";

export default function ForceGraph2DPage() {
    const {appBarHeight} = useAppBarContext();
    const {leftDrawer} = useDrawerContext();
    const {mode, toggleTheme} = useTheme();
        const graphRef = useRef();


    const [width, height] = useWindowSize();

    const [controls, setControls] = useState('controls', {'DAG Orientation': 'td'});
    const [showGraphElem, setShowGraphElem] = useState('showGraphElem', true);

    const [csvData, setCsvData] = useState('');

    useEffect(() => {
        fetch('./force_graph_datas/2d_graph_data.csv')
            .then(r => r.text())
            .then(setCsvData);
    }, []);

    const data = useMemo(() => {
        const nodes = [], links = [];
        if (csvData) {
            const parsedData = d3.csvParse(csvData);
            parsedData.forEach(({size, path}) => {
                const levels = path.split('/'),
                    level = levels.length - 1,
                    label = levels[levels.length - 1],
                    module = level > 0 ? levels[1] : null,
                    leaf = levels.pop(),
                    parent = levels.join('/');

                const node = {
                    label,
                    path,
                    leaf,
                    module,
                    size: +size || 20,
                    level
                };

                nodes.push(node);

                if (parent) {
                    links.push({source: parent, target: path, targetNode: node});
                }
            });
        }
        return {nodes, links};
    }, [csvData]);

    const fgRef = useRef(null);

    useEffect(() => {
        if (fgRef.current) {
            fgRef.current.d3Force('collision', d3.forceCollide(node => Math.sqrt(100 / (node.level + 1))));
        }
    }, [controls['DAG Orientation'], data]);

    // 按钮事件 start
    const handleHideElement = () => {
        setShowGraphElem(prev => !prev);
    };

    const handleFitScreen = () => {
        if (fgRef.current) {
            fgRef.current.zoomToFit(1000);
        }
    };

    const handleOrientationChange = () => {
        const newOrientation = controls['DAG Orientation'] === 'td' ? 'lr' :
            controls['DAG Orientation'] === 'lr' ? 'radialin' : controls['DAG Orientation'] === 'radialin' ? null : 'td';
        setControls({'DAG Orientation': newOrientation});
    };
    // 按钮事件 end

    // 组件属性 start
    const buttonProps = {
        hideElement: {
            style: {
                position: 'absolute',
                bottom: 16,
                right: 16,
            },
            icon: <HideSourceIcon/>,
            onClick: handleHideElement
        },
        fitScreen: {
            style: {
                position: 'absolute',
                bottom: 80,
                right: 16,
                visibility: showGraphElem ? 'visible' : 'hidden'
            },
            icon: <FitScreenIcon/>,
            onClick: handleFitScreen
        },
        swapOrientation: {
            style: {
                position: 'absolute',
                bottom: 144,
                right: 16,
                visibility: showGraphElem ? 'visible' : 'hidden'
            },
            icon: <SwapHorizIcon/>,
            onClick: handleOrientationChange
        }
    };

    const selectProps = {
        dataset: {
            additionalStyle: {
                position: 'absolute',
                top: 16,
                left: 16,
                visibility: showGraphElem ? 'visible' : 'hidden'
            },
            additionalSelectStyle: {}
        }
    }
    // 组件属性 end

        function fitGraphToScreen() {
        if (graphRef && graphRef.current) {
            graphRef.current.zoomToFit(800)
        }
    }

        const actions = [
        {icon: <FitScreenRoundedIcon/>, name: '缩放视角', onClick: fitGraphToScreen},
        {icon: <SwapHorizIcon/>, name: '切换样式', onClick: handleOrientationChange},
    ];

    return (
        <Box sx={{
            position: 'absolute', top: appBarHeight, left: leftDrawer.collapsedWidth, right: 0, bottom: 0,
        }}>
            <ForceGraph2D
                ref={graphRef}
                graphData={data}
                dagMode={controls['DAG Orientation']}
                dagLevelDistance={300}
                backgroundColor={mode === 'light' ? '#f0f2f5' : '#090a0b'}
                linkColor={() => mode === 'light' ? '#090a0b' : '#f0f2f5'}
                nodeRelSize={1}
                nodeId="path"
                nodeVal={node => 100 / (node.level + 1)}
                nodeLabel="label"
                nodeAutoColorBy="module"
                linkDirectionalParticles={2}
                linkDirectionalParticleWidth={2}
                d3VelocityDecay={0.3}
                height={window.innerHeight - appBarHeight}
                width={window.innerWidth - leftDrawer.collapsedWidth}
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
            {/*{Object.entries(buttonProps).map(([key, props]) => (*/}
            {/*    <BtnGraph key={key} additionalStyle={props.style} onClick={props.onClick} icon={props.icon}/>*/}
            {/*))}*/}
            {/*{Object.entries(selectProps).map(([key, props]) => (*/}
            {/*    <SelectDataset additionalStyle={props.additionalStyle} additionalSelectStyle={props.additionalSelectStyle}></SelectDataset>*/}
            {/*))}*/}
        </Box>
    );
}