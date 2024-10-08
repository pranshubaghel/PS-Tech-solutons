import React from 'react'
import { Box, Typography, Button, Grid, Card, CardMedia, CardContent, CardActions } from '@mui/material';
const FirstPage = () => {
    return (
        <>
            <Box sx={{ padding: '40px 0' }}>
                <Grid container spacing={4} alignItems="center" sx={{border:"2px solid red", width:"80%",margin:"auto"}}>
                    {/* Left Section */}
                    <Grid item xs={12} md={6} >
                        <Box sx={{ maxWidth: 500 }}>
                            <Typography variant="overline" sx={{ fontWeight: 500,border:"1px solid gray",padding:"5px" ,borderRadius:"5px"}}>
                                OUR VALUE
                            </Typography>
                            <Typography variant="h4" sx={{ fontWeight: 'bold', marginTop: 1 }}>
                                Relationship Beyond Contracts
                            </Typography>
                            <Typography variant="body1" sx={{ marginTop: 2 }}>
                                A solution is only valuable when it truly helps the people it's meant for. In every service we offer, we go beyond what's required to create lasting relationships and connect our passion with your business goals.
                            </Typography>
                            <Button
                                variant="text"
                                sx={{ marginTop: 2, textTransform: 'none', color: 'red' }}
                            >
                                Know More
                            </Button>
                        </Box>
                    </Grid>

                    {/* Right Section */}
                    <Grid item xs={12} md={6}>
                        <Card sx={{ borderRadius: 4 }}>
                            <CardMedia
                                component="img"
                                image=""
                                alt=""
                            />
                            <CardContent>
                                <Typography variant="body2" color="text.secondary">
                                    Watch Video
                                </Typography>
                            </CardContent>
                            <CardActions>
                                <Button size="small">Watch Video</Button>
                            </CardActions>
                        </Card>
                    </Grid>
                </Grid>
            </Box>

        </>)
}

export default FirstPage