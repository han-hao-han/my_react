import HubIcon from '@mui/icons-material/Hub';
import LanIcon from '@mui/icons-material/Lan';
import LineAxisIcon from '@mui/icons-material/LineAxis';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import DatasetIcon from '@mui/icons-material/Dataset';
import {ReactElement} from 'react';

interface BaseItem {
    name?: string;
}

interface DrawerHeaderItem extends BaseItem {
    type: 'header';
}

interface DrawerDividerItem {
    type: 'divider';
}

interface DrawerNavigationItem extends BaseItem {
    type: 'item';
    shortname: string;
    icon: ReactElement;
    to: string;
}

export type DrawerItem = DrawerHeaderItem | DrawerDividerItem | DrawerNavigationItem;

const drawerItems: DrawerItem[] = [
    {name: '数据可视化', type: 'header'},
    {name: '3D 可视化', shortname: '3D图', type: 'item', icon: <HubIcon/>, to: '/'},
    {name: '2D 可视化', shortname: '2D图', type: 'item', icon: <LanIcon/>, to: '/2d_graph'},
    {name: '数据统计', shortname: '数据统计', type: 'item', icon: <LineAxisIcon/>, to: '/statistical_chart'},
    {name: '地图统计', shortname: '地图统计', type: 'item', icon: <LocationOnIcon/>, to: '/map_chart'},
    {type: 'divider'},
    {name: '数据管理', type: 'header'},
    {name: '数据管理', shortname: '数据管理', type: 'item', icon: <DatasetIcon/>, to: '/data_management'},
];

export function getDrawerItems(): DrawerItem[] {
    return drawerItems;
}
