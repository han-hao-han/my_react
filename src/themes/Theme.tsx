import {createTheme} from '@mui/material/styles';

export const lightTheme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#1976d2',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#dc004e',
            contrastText: '#ffffff',
        },
        background: {
            default: '#f0f2f5',
            paper: '#ffffff',
        },
        text: {
            primary: '#000000',
            secondary: '#333333',
        },
    },
    typography: {
        h1: {
            color: '#000000',
        },
        h2: {
            color: '#000000',
        },
        // 更多文本样式设置
    },
    components: {
        MuiDrawer: {
            styleOverrides: {
                paper: {
                    backgroundColor: '#f0f2f5', // Light theme background color for the drawer
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: '#f0f2f5', // Light theme background color for the AppBar
                    color: '#000000', // Light theme text color for the AppBar
                    transition: 'background-color 0.3s ease, color 0.3s ease',
                },
            },
        },
        MuiListItemButton: {
            styleOverrides: {
                root: {
                    '&:hover': {
                        backgroundColor: '#c8cbcf', // Light theme hover color for ListItemButton
                    },
                },
            },
        },
        MuiSvgIcon: {
            styleOverrides: {
                root: {
                    color: '#334866', // Light theme color for icons
                },
            },
        },
        MuiDivider: {
            styleOverrides: {
                root: {
                    backgroundColor: '#d3d5d7', // Light theme color for Divider
                },
            },
        },
        MuiFab: {
            styleOverrides: {
                root: {
                    backgroundColor: '#001f3b',
                    '&:hover': {
                        backgroundColor: '#000000', // Light theme hover color for ListItemButton
                    },
                },
            },
        },
        MuiDialog: {
            styleOverrides: {
                paper: {
                    backgroundColor: '#ffffff', // 设置你的背景颜色
                },
            },
        },
        MuiDataGrid: {
            styleOverrides: {
                root: {
                    '& .MuiDataGrid-columnHeaderTitleContainer': {
                        backgroundColor: '#ffffff',
                    },
                    '& .MuiDataGrid-columnHeader--sortable': {
                        backgroundColor: '#ffffff',
                    },
                    '& .MuiDataGrid-main': {
                        backgroundColor: '#ffffff',
                    },
                    '& .MuiDataGrid-footerContainer': {
                        backgroundColor: '#ffffff',
                    },
                },
            },
        },
    },
});

export const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#90caf9',
            contrastText: '#000000',
        },
        secondary: {
            main: '#f48fb1',
            contrastText: '#000000',
        },
        background: {
            default: '#090a0b',
            paper: '#1c252e',
        },
        text: {
            primary: '#ffffff',
            secondary: '#bbbbbb',
        },
    },
    typography: {
        h1: {
            color: '#ffffff',
        },
        h2: {
            color: '#ffffff',
        },
    },
    components: {
        MuiDrawer: {
            styleOverrides: {
                paper: {
                    backgroundColor: '#090a0b', // Light theme background color for the drawer
                },
            },
        },

        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: '#090a0b', // Light theme background color for the AppBar
                    color: '#ffffff', // Light theme text color for the AppBar
                },
            },
        },
        MuiListItemButton: {
            styleOverrides: {
                root: {
                    '&:hover': {
                        backgroundColor: '#81889c', // Dark theme hover color for ListItemButton
                    },
                },
            },
        },
        MuiSvgIcon: {
            styleOverrides: {
                root: {
                    color: '#ffffff', // Light theme color for icons
                },
            },
        },
        MuiDivider: {
            styleOverrides: {
                root: {
                    backgroundColor: '#403f3f', // Light theme color for Divider
                },
            },
        },
        MuiFab: {
            styleOverrides: {
                root: {
                    backgroundColor: '#012355',
                    '&:hover': {
                        backgroundColor: '#0147aa', // Light theme hover color for ListItemButton
                    },
                },
            },
        },
        MuiDialog: {
            styleOverrides: {
                paper: {
                    backgroundColor: '#1c252e', // 设置你的背景颜色
                },
            },
        },
        MuiDataGrid: {
            styleOverrides: {
                root: {
                    '& .MuiDataGrid-columnHeaderTitleContainer': {
                        backgroundColor: '#1c252e',
                    },
                    '& .MuiDataGrid-columnHeader--sortable': {
                        backgroundColor: '#1c252e',
                    },
                    '& .MuiDataGrid-main': {
                        backgroundColor: '#1c252e',
                    },
                    '& .MuiDataGrid-footerContainer': {
                        backgroundColor: '#1c252e',
                    },
                    "& .MuiDataGrid-row": {
                        borderRadius: "5px",
                    },
                },
            },
        },
    },
});