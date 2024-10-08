import React from 'react';
import { Grid, Typography, Box, Card } from '@mui/material';

const CustomSoftwareDevelopmentSection = () => {
  return (
    <Box sx={{ padding: '2rem', backgroundImage: 'linear-gradient(90deg, #edebea, #f9f9f7)' }}> {/* Fixed backgroundImage syntax */}
      {/* Statistics Section */}
      <Grid container spacing={3} justifyContent="center">
        {[
          { label: 'Years of Experience', value: '13+' },
          { label: 'Development Staff', value: '150+' },
          { label: 'Countries Served', value: '75+' },
          { label: 'Project Delivered', value: '1100+' },
          { label: 'Repeated Clients', value: '85+' },
          { label: 'Hours of Efforts', value: '3.0M+' }
        ].map((stat, index) => (
          <Grid item xs={12} sm={6} md={2} key={index}>
            <Card
              sx={{
                padding: '1.5rem',
                textAlign: 'center',
                borderRadius: '12px',
                boxShadow: 'none',
                border: '1px solid #e0e0e0', // Light border around the box
                backgroundColor: '#ffffff', // Background white like in the image
                '&:hover': {
                  boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)', // Adds a subtle shadow on hover
                }
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#001F54' }}>
                {stat.value}
              </Typography>
              <Typography variant="body2" sx={{ color: '#666666', marginTop: '0.5rem' }}>
                {stat.label}
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Main Content Section with Text on the Left and Image on the Right */}
      <Grid container spacing={3} sx={{ marginTop: '3rem', alignItems: 'center' }}>
        {/* Left Side: Text Content */}
        <Grid item xs={12} md={6}>
          <Box sx={{ paddingRight: '2rem' }}>
            <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
              Empowering Businesses with Custom Software Development Services
            </Typography>
            <Typography variant="body1" sx={{ color: '#888', marginTop: '1rem' }}>
              Custom software development services play a crucial role in driving business growth by tailoring technology solutions to meet the specific needs and challenges of a company. This ensures that the software aligns perfectly with the business processes, workflows, and objectives. We provide Best Custom Software Development services to our Clients. Custom software can be designed to enhance the overall customer experience. Whether it's a user-friendly interface, personalized features, or seamless integration, a well-developed software solution contributes to customer satisfaction, loyalty, and retention.
            </Typography>
          </Box>
        </Grid>

        {/* Right Side: Image */}
        <Grid item xs={12} md={6}>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <img src="https://infograins.com/static/media/s01.2fb884f3469ed5a65dd5.png" alt="3D Graphics" style={{ maxWidth: '100%', height: 'auto' }} />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CustomSoftwareDevelopmentSection;
