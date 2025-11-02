import {AppBar, Dialog} from "@mui/material";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Box from "@mui/material/Box";

function StatisticcsDialog({open, onClose, item, select}) {
    if (!item) {
        return null;
    }
    return (
        <Dialog
            fullScreen
            open={open}
            onClose={onClose}
        >
            <AppBar sx={{position: 'relative'}} elevation={0}>
                <Toolbar>
                    <Box sx={{display: 'flex', flex: 1, alignItems: 'center', padding: '5px 0'}}>
                        <Typography sx={{maxWidth: '80%'}} variant="h4" component="div">
                            {item.title}
                            <Typography variant="subtitle2" sx={{whiteSpace: 'normal', wordBreak: 'break-word'}}>
                                {item.description}
                            </Typography>
                        </Typography>
                    </Box>
                    {item.select}
                    <IconButton
                        edge="end"
                        color="inherit"
                        onClick={onClose}
                        aria-label="close"
                        sx={{marginLeft: 2}}
                    >
                        <CloseIcon/>
                    </IconButton>
                </Toolbar>
            </AppBar>
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                    p: 2
                }}
            >
                {item.chart}
            </Box>
        </Dialog>
    )
}

export default StatisticcsDialog;