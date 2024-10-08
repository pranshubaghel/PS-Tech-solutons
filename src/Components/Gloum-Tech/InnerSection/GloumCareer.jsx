import React from 'react';
import { Box, Typography } from '@mui/material';
import GloumOpportunity from './GloumOpportunity ';
import GloumFooter from '../GloumFooter';

function GloumCareer() {
    return (
        <>
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100vh',
                backgroundImage: 'url(https://images.squarespace-cdn.com/content/v1/5423b6e8e4b0b36a43c266e8/1519623679102-F9RY8MSTHTJRI2X7APXY/WEBSITE+MAIN+BANNER-02+%281%29.jpg?format=1500w)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative',
                color: 'white',
                textAlign: 'center',
            }}
        >
            
        </Box>
        <Box><GloumOpportunity/></Box>
        <Box><GloumFooter/></Box>
        
        </>
    );
}

export default GloumCareer;