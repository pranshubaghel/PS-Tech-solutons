import React from 'react';
import { Box, Grid, Typography } from '@mui/material';

const GloumVision = () => {
  return (
    <Grid container spacing={2} alignItems="center" sx={{ padding: '20px' }}>
      {/* Left Side: Airplane Icon and Circular Target */}
      <Grid item xs={12} md={6}>
        {/* Displaying the Image */}
        <Box sx={{ 
          width: '100%', 
          height: 'auto', 
          display: 'flex', 
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <img
            src="https://infograins.com/static/media/business.10c39e9988cc98d275e0.png"
            alt="Business"
            style={{ maxWidth: '100%', height: 'auto' }} // Ensures the image scales properly
          />
        </Box>
      </Grid>

      {/* Right Side: Vision Text */}
      <Grid item xs={12} md={6}>
        <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', marginBottom: '16px' }}>
          Our Vision
        </Typography>
        <Typography variant="body1" sx={{ color: '#333' }}>
          Our goal is to assist businesses in accelerating the adoption of new technologies, solving the complicated problems that always arise during the digital evolution, and coordinating continuing innovation. Regardless of whether it's a consumer-focused app or a revolutionary enterprise-class solution, the business manages the entire process from conception to delivery and offers continuous support.
        </Typography>
      </Grid>
    </Grid>
  );
};

export default GloumVision;
