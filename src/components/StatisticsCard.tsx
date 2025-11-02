import {Grid, Paper, Tooltip} from "@mui/material";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import CropFreeIcon from "@mui/icons-material/CropFree";

function StatisticsCard({key, title, chart, select, onClick}) {
    return (
        <Paper elevation={0} sx={{padding: 3, borderRadius: 4}}>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Grid container direction="row" alignItems="center" justifyContent="space-between"
                          xs={12}>
                        <Grid item>
                            <Tooltip title={title}>
                                <Typography variant="h5" align="center">{title}</Typography>
                            </Tooltip>
                        </Grid>
                        <Grid item>
                            <Box display="flex" alignItems="center" justifyContent="flex-end">
                                {select}
                                <IconButton onClick={onClick} sx={{marginLeft: 2}}>
                                    <CropFreeIcon/>
                                </IconButton>
                            </Box>
                        </Grid>
                    </Grid>
                </Grid>
                <Grid item xs={12} height={400}>
                    {chart}
                </Grid>
            </Grid>
        </Paper>
    )
}

export default StatisticsCard;