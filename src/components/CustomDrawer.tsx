import {CSSObject, styled, Theme, useTheme as useMuiTheme} from '@mui/material/styles';
import MuiDrawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import {getDrawerItems, DrawerItem} from '../datas/DrawerItems.tsx';
import {NavLink} from 'react-router-dom';
import {Button, Stack, Tooltip} from '@mui/material';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import ListItemText from '@mui/material/ListItemText';
import {useTheme as useLightDarkTheme} from '../context/ThemeContext.tsx';
import {useDrawerContext} from '../context/DrawerContext.tsx';
import {useAppBarContext} from '../context/AppBarContext.tsx';

const openedMixin = (theme: Theme, drawerWidth: number): CSSObject => ({
    width: drawerWidth,
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: 'hidden',
});

const closedMixin = (theme: Theme, collapsedWidth: number): CSSObject => ({
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: 'hidden',
    width: `${collapsedWidth}px`,
});

const DrawerRoot = styled(MuiDrawer, {shouldForwardProp: prop => prop !== 'open'})(() => ({
    width: '100%',
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
}));

const CustomDrawer = () => {
    const {leftDrawer} = useDrawerContext();
    const {appBarHeight} = useAppBarContext();
    const {mode} = useLightDarkTheme();
    const theme = useMuiTheme();

    const openedStyles = openedMixin(theme, leftDrawer.expandedWidth);
    const closedStyles = closedMixin(theme, leftDrawer.collapsedWidth);

    const renderHeader = (item: DrawerItem, index: number) => {
        if (!leftDrawer.open || item.type !== 'header') {
            return null;
        }
        return (
            <ListItem key={`header-${index}`} disablePadding sx={{display: 'block', margin: '10px 0'}}>
                <Typography variant="button" sx={{paddingLeft: '15px'}}>{item.name}</Typography>
            </ListItem>
        );
    };

    const renderDivider = (index: number) => (
        <Box key={`divider-${index}`} sx={{margin: '15px 0'}}>
            <Divider variant="middle"/>
        </Box>
    );

    const renderNavigationItem = (item: DrawerItem, index: number) => {
        if (item.type !== 'item') {
            return null;
        }

        const activeStyles = (isActive: boolean) => ({
            backgroundColor: mode === 'light'
                ? (isActive ? '#dee2e6' : '#f0f2f5')
                : (isActive ? '#474d5d' : '#090a0b'),
        });

        return (
            <NavLink
                to={item.to}
                key={`item-${index}`}
                style={{textDecoration: 'none', color: 'inherit'}}
            >
                {({isActive}) => (
                    <ListItem disablePadding sx={{margin: '5px 0'}}>
                        {leftDrawer.open ? (
                            <Tooltip title={item.name} disableHoverListener placement="right">
                                <ListItemButton
                                    sx={{
                                        minHeight: 48,
                                        justifyContent: 'initial',
                                        px: 2.5,
                                        borderRadius: 3,
                                        ...activeStyles(isActive),
                                    }}
                                >
                                    <ListItemIcon
                                        sx={{
                                            minWidth: 0,
                                            mr: 3,
                                            justifyContent: 'center',
                                        }}
                                    >
                                        {item.icon}
                                    </ListItemIcon>
                                    <ListItemText primary={item.name} sx={{opacity: 1}}/>
                                </ListItemButton>
                            </Tooltip>
                        ) : (
                            <Button
                                fullWidth
                                sx={{
                                    textDecoration: 'none',
                                    color: 'inherit',
                                    borderRadius: '8px',
                                    py: 1.5,
                                    ...activeStyles(isActive),
                                }}
                            >
                                <Stack direction="column" alignItems="center">
                                    {item.icon}
                                    <Typography sx={{fontSize: '10px', marginTop: '8px'}}>
                                        {item.shortname}
                                    </Typography>
                                </Stack>
                            </Button>
                        )}
                    </ListItem>
                )}
            </NavLink>
        );
    };

    return (
        <DrawerRoot
            variant="permanent"
            open={leftDrawer.open}
            sx={{
                ...(leftDrawer.open ? openedStyles : closedStyles),
                '& .MuiDrawer-paper': {
                    ...(leftDrawer.open ? openedStyles : closedStyles),
                    border: 'none',
                    padding: leftDrawer.open ? '0 10px' : '0 2px',
                    zIndex: theme.zIndex.drawer + 1,
                    marginTop: `${appBarHeight}px`,
                },
            }}
        >
            <List>
                {getDrawerItems().map((item, index) => {
                    if (item.type === 'header') {
                        return renderHeader(item, index);
                    }
                    if (item.type === 'divider') {
                        return renderDivider(index);
                    }
                    return renderNavigationItem(item, index);
                })}
            </List>
        </DrawerRoot>
    );
};

export default CustomDrawer;
