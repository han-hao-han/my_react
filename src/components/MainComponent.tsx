import Box from '@mui/material/Box';
import {Outlet} from "react-router-dom";
import CustomAppBar from "./CustomAppBar.tsx";
import CustomDrawer from "./CustomDrawer.tsx";


export default function MainComponent() {
    return (
        <>
            <CustomAppBar/>
            <CustomDrawer/>
            <Box component="main">
                <Outlet/>
            </Box>
        </>
    );
}
