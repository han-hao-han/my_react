import {useNavigate} from "react-router-dom";
import {Box, Button, Container, Typography} from "@mui/material";
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import {useTheme} from "../context/ThemeContext.tsx";

export default function NotFoundPage() {
    const {mode, toggleTheme} = useTheme();


    const navigate = useNavigate();

    const handleGoHome = () => {
        navigate('/');
    };

    return (
        <Box sx={{backgroundColor: mode === 'light' ? '#f0f2f5' : '#090a0b', height: '100vh', width: '100vw'}}>
        <Container component="main" maxWidth="md"
                   style={{position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)'}}>
            <Box display="flex" flexDirection="column" alignItems="center" textAlign="center">
                <ErrorOutlineIcon style={{fontSize: '100px', color: '#d83c32'}}/>
                <Typography variant="h1" component="h1" gutterBottom>
                    404
                </Typography>
                <Typography variant="h5" component="h2" gutterBottom>
                    抱歉！您访问的页面不存在。
                </Typography>
                <Button variant="contained" onClick={handleGoHome} style={{marginTop: "15px", backgroundColor: '#3181f1'}}>
                    返回主页
                </Button>
            </Box>
        </Container>
        </Box>
    );
}