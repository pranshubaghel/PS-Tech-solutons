import React from 'react';
import { Box, Typography, Grid, Button } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';  // Example icon

const InfoSection = () => {
  return (
    <Box sx={{ padding: '40px 20px', backgroundColor: '#f7f7f7' }}>
      <Grid container spacing={4} alignItems="center">
        {/* Left side - Text content */}
        <Grid item xs={12} md={6}>
          <Box>
            <Typography variant="h4" gutterBottom>
              Why GloumTech Is Unique?
            </Typography>

            {/* First Section */}
            <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
              <WhatsAppIcon style={{ fontSize: 50, color: '#4CAF50', marginRight: '15px' }} />
              <Box>
                <Typography variant="h6">Streamlined Sales Procedure</Typography>
                <Typography>
                  Join us for a flawless sales journey. We put our partners’ interests first, responding to any inquiries right away and providing thorough help at every turn.
                </Typography>
              </Box>
            </Box>

            {/* Second Section */}
            <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
              <WhatsAppIcon style={{ fontSize: 50, color: '#4CAF50', marginRight: '15px' }} />
              <Box>
                <Typography variant="h6">Experience with SMCs and Enterprises</Typography>
                <Typography>
                  Our capabilities have been used in several partnerships with SMCs and big enterprises. We can help you develop scalable solutions or an established organization with complicated needs.
                </Typography>
              </Box>
            </Box>

            {/* Third Section */}
            <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
              <WhatsAppIcon style={{ fontSize: 50, color: '#4CAF50', marginRight: '15px' }} />
              <Box>
                <Typography variant="h6">Clear Frameworks and Procedures</Typography>
                <Typography>
                  We offer top-notch software thanks to our clearly defined workflows. Productivity and on-time deployment are guaranteed by the agile frameworks.
                </Typography>
              </Box>
            </Box>

            {/* Call to Action Button */}
            <Box sx={{ display: 'flex', justifyContent: 'start', marginTop: '20px' }}>
              <Button variant="contained" color="success">Get a Free Quote</Button>
            </Box>
          </Box>
        </Grid>

        {/* Right side - Image */}
        <Grid item xs={12} md={6}>
          <Box
            component="img"
            src="https://infograins.com/static/media/service.012a8a57635f629c3897.png" // Replace with actual image URL
            alt="Service Image"
            sx={{ width: '100%', height: 'auto', borderRadius: '10px' }} // Adjust dimensions and styling
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default InfoSection;
