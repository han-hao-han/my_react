import MainComponent from "./components/MainComponent.tsx";
import Box from "@mui/material/Box";
import AppProviders from "./utils/AppProviders.tsx";

function App() {

    return (
        <AppProviders>
            <Box sx={{display: "flex"}}>
                <MainComponent/>
            </Box>
        </AppProviders>
    )
}

export default App
