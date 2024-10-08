import React from 'react';
import { Grid, Card, CardContent, Typography, Avatar } from '@mui/material';

// Sample image URL, you can replace these with the actual image paths
const startupsIcon = 'https://res.cloudinary.com/infograinsdevelop/image/upload/v1/media/build_connection/Startups_ro9oen';
const enterprisesIcon = 'https://res.cloudinary.com/infograinsdevelop/image/upload/v1/media/build_connection/Enterprises_wgldgo';
const agencyIcon = 'https://res.cloudinary.com/infograinsdevelop/image/upload/v1/media/build_connection/Agency_skr3sw';

const services = [
  {
    title: 'Startups',
    description: 'Developing a concept for a startup? Bring it to us to see how it develops from a concept to a fully-featured project.',
    icon: startupsIcon
  },
  {
    title: 'Enterprises',
    description: 'Our software development solutions for SMEs can accelerate your company’s growth and has been recognized for its excellence.',
    icon: enterprisesIcon
  },
  {
    title: 'Agency',
    description: 'We are industry pioneers with outstanding expertise in overall IT development solutions to help you with your projects.',
    icon: agencyIcon
  }
];

const ServiceCard = ({ service }) => (
  <Card style={{ textAlign: 'center', padding: '20px', boxShadow: 'none', border: '1px solid #f0f0f0' }}>
    <Avatar src={service.icon} alt={service.title} style={{ width: 60, height: 60, margin: 'auto' }} />
    <CardContent>
      <Typography variant="h6" style={{ fontWeight: 'bold', margin: '10px 0' }}>
        {service.title}
      </Typography>
      <Typography variant="body2" color="textSecondary">
        {service.description}
      </Typography>
    </CardContent>
  </Card>
);

const ServicesGrid = () => {
  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#f5f5f5' }}>
      <Typography variant="h4" align="center" gutterBottom>
        We build connections with everyone!!
      </Typography>
      <Grid container spacing={4} justifyContent="center">
        {services.map((service, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <ServiceCard service={service} />
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default ServicesGrid;
