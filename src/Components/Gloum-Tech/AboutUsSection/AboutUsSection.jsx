import React from "react";
import { Box, Typography } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InfoSection from "./InfoSection";
import GloumVision from "./GloumVision";
import ServicesGrid from "./ServicesGrid";

const AboutUsSection = () => {
  return (
    <>
    <Box
      sx={{
        backgroundColor: "#1A1B41", // Adjust color for header section
        padding: "40px 20px",
        textAlign: "center",
        color: "#ffffff",
        position: "relative",
      }}
    >
      {/* Floating WhatsApp Icon */}
      <WhatsAppIcon
        sx={{
          fontSize: 50,
          color: "green",
          position: "absolute",
          top: "10px",
          left: "20px",
        }}
      />

      {/* "About Us" Header */}
      <Typography variant="h3" sx={{ fontWeight: "bold", marginBottom: "20px" }}>
        About Us
      </Typography>

      {/* Description Text */}
      <Typography
        variant="body1"
        sx={{
          maxWidth: "800px",
          margin: "0 auto",
          lineHeight: 1.6,
          fontSize: "18px",
        }}
      >
        We are a software development business that enjoys solving challenging
        issues! We concentrate on the overall IT sector along with implementing
        solutions for AI/ML, Mobile App, Robotics & IoT. We will assist your
        company in expanding by developing quick and effective mobile and web
        applications.
      </Typography>

      {/* Second Section with logo and description */}
      <Box
        sx={{
          padding: "40px 0",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          backgroundColor: "#f4f4f9", // Light background for bottom section
        }}
      >
        {/* Placeholder for the logo */}
        <Box
          component="img"
          src="https://infograins.com/static/media/service.012a8a57635f629c3897.png" // Replace with actual logo URL
          alt="Company Logo"
          sx={{ width: "150px", height: "150px", marginBottom: "20px" }}
        />

        {/* Years of Service */}
        <Typography variant="h5" sx={{ color: "#27ae60", fontWeight: "bold" }}>
          8+ Years of Unmatched Services
        </Typography>

        {/* Description Text */}
        <Typography
          variant="body2"
          sx={{
            maxWidth: "600px",
            marginTop: "10px",
            textAlign: "center",
            fontSize: "16px",
            color:'blue'
          }}
        >
          Our goal of creating cutting-edge business solutions hasn’t changed
          since our company’s inception. Our team is aware of your company’s
          requirements and offers a strong solution you can rely on. Our
          fundamental guiding principle is quality, and we have delivered...
        </Typography>
      </Box>
      
    </Box>
    <Box><InfoSection/></Box>
    <Box><GloumVision/></Box>
    <Box><ServicesGrid/></Box>
   </>
  );
};

export default AboutUsSection;
