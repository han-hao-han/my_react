import Box from "@mui/material/Box";
import {useDrawerContext} from "../context/DrawerContext.tsx";
import {useAppBarContext} from "../context/AppBarContext.tsx";
import {Button, Paper} from "@mui/material";
import {
    DataGrid,
    GridColumnMenu,
    GridColumnMenuProps,
    GridToolbarColumnsButton,
    GridToolbarContainer,
    GridToolbarDensitySelector,
    GridToolbarExport,
    GridToolbarFilterButton
} from "@mui/x-data-grid";
import {useDemoData} from '@mui/x-data-grid-generator';
import {useEffect, useState} from "react";
import {fetchNodeLinkDataFromFolder} from "../datas/ForceGraph3DData.tsx";
import { zhCN } from '@mui/x-data-grid/locales';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import FileDownloadIcon from '@mui/icons-material/FileDownload';


// function CustomUserItem(props: GridColumnMenuItemProps) {
//   const { myCustomHandler, myCustomValue } = props;
//   return (
//     <MenuItem onClick={myCustomHandler}>
//       <ListItemIcon>
//         <SettingsApplicationsIcon fontSize="small" />
//       </ListItemIcon>
//       <ListItemText>{myCustomValue}</ListItemText>
//     </MenuItem>
//   );
// }

function CustomColumnMenu(props: GridColumnMenuProps) {
    return (
        <GridColumnMenu
            {...props}
            // slots={{
            //   // Add new item
            //   columnMenuUserItem: CustomUserItem,
            // }}
            slotProps={{
                columnMenuUserItem: {
                    // set `displayOrder` for new item
                    displayOrder: 15,
                    // pass additional props
                    myCustomValue: 'Do custom action',
                    myCustomHandler: () => alert('Custom handler fired'),
                },
            }}
        />
    );
}


function DataManagementPage() {
    const {leftDrawer} = useDrawerContext();
    const {appBarHeight} = useAppBarContext();
    const [gridData, setGridData] = useState();
    const [gridColumns, setGridColumns] = useState();

    const {data} = useDemoData({
        dataSet: 'Commodity',
        rowLength: 200,
        maxColumns: 20,
    });

    useEffect(() => {
        const fetchData = async () => {
            const data = await fetchNodeLinkDataFromFolder("3d_graph_sample_data");
            const allFields = new Set();
            data.nodes.forEach(node => {
                Object.keys(node).forEach(key => {
                    allFields.add(key);
                });
            });

            const dynamicColumns = Array.from(allFields).map((key) => ({
                field: key,
                headerName: key,
                flex: 1,
                minWidth: 150 // 设置每列的最小宽度
            }));
            setGridColumns(dynamicColumns);
            setGridData(data);
        };

        fetchData();
    }, []);

    function CustomToolbar() {
        return (
            <GridToolbarContainer sx={{padding: 1}}>
                <Button startIcon={<AddIcon/>}>新增数据</Button>
                <Button startIcon={<RemoveIcon/>}>批量删除</Button>
                <GridToolbarColumnsButton/>
                <GridToolbarFilterButton/>
                <GridToolbarDensitySelector/>
                <Box sx={{flexGrow: 1}}/>
                <Button startIcon={<FileUploadIcon/>}>导入</Button>
                <GridToolbarExport/>
            </GridToolbarContainer>
        );
    }


    return <Box sx={{
        position: 'absolute', top: appBarHeight, left: leftDrawer.collapsedWidth, right: 0, bottom: 0, overflow: 'auto'
    }}>
        <Paper elevation={0}
               sx={{
                   width: 'calc(100% - 40px)',
                   height: 'calc(100% - 40px)',
                   margin: '20px',
                   boxSizing: 'border-box',
               }}>
            {gridData && gridData.nodes && gridData.nodes.length > 0 &&
                <DataGrid checkboxSelection rows={gridData.nodes} columns={gridColumns}
                          slots={{toolbar: CustomToolbar}}
                          localeText={zhCN.components.MuiDataGrid.defaultProps.localeText}
                />
            }
        </Paper>
    </Box>;
}

export default DataManagementPage;