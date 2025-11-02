import CssBaseline from "@mui/material/CssBaseline";
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import NotFoundPage from "./pages/NotFoundPage.tsx";
import MapPage from "./pages/MapPage.tsx";
import ForceGraph3DPage from "./pages/ForceGraph3DPage.tsx";
import {ThemeProvider} from "./context/ThemeContext.tsx";
import StatisticsPage from "./pages/StatisticsPage.tsx";
import DataManagementPage from "./pages/DataManagementPage.tsx";
import ForceGraph2DPage from "./pages/ForceGraph2DPage.tsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App/>,
        errorElement: <NotFoundPage/>,
        children: [
            {
                path: "/",
                element: <ForceGraph3DPage/>,
            },
            {
                path: "/2d_graph",
                element: <ForceGraph2DPage/>
            },
            {
                path: "/map_chart",
                element: <MapPage/>,
            },
            {
                path: "/statistical_chart",
                element: <StatisticsPage/>
            },
            {
                path: "/data_management",
                element: <DataManagementPage/>,
            }
        ],
    },
]);


ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <ThemeProvider>
            <CssBaseline/>
            <RouterProvider router={router}/>
        </ThemeProvider>
    </React.StrictMode>,
)
