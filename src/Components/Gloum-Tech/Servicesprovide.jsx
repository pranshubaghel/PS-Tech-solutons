import React from "react";
import { Grid, TextField, Button, Typography } from "@mui/material";

const Servicesprovide= () => {
  return (
    <Grid container spacing={3} style={{ padding: "50px", backgroundColor: "#1d1d1d", color: "white" }}>
      {/* Left Section: Contact Information */}
      <Grid item xs={12} md={6}>
        <Typography variant="h3" gutterBottom style={{ fontWeight: "bold" }}>
          get in touch
        </Typography>
        <Typography variant="body1" paragraph>
          We would love to hear from you, please fill in the form below or mail us your requirements on gloum@gloumconnect
        </Typography>

        <Typography variant="h6" gutterBottom style={{ marginTop: "20px", textTransform: "uppercase" }}>
          Contact Information
        </Typography>
        <Typography variant="body2">GLOUM CONNECT</Typography>

        <Typography variant="h6" gutterBottom style={{ marginTop: "20px", textTransform: "uppercase" }}>
          Email
        </Typography>
        <Typography variant="body2">gloum@gloumconnect</Typography>

        <Typography variant="h6" gutterBottom style={{ marginTop: "20px", textTransform: "uppercase" }}>
          Phone
        </Typography>
        <Typography variant="body2">IND +91 9770477239</Typography>

        <Typography variant="h6" gutterBottom style={{ marginTop: "20px", textTransform: "uppercase" }}>
          On the Skype
        </Typography>
        <Typography variant="body2">point2solutions</Typography>
      </Grid>

      {/* Right Section: Contact Form */}
      <Grid item xs={12} md={6}>
        <form noValidate autoComplete="off">
          <Grid container spacing={2}>
            {/* Name and Mobile */}
            <Grid item xs={6}>
              <TextField
                fullWidth
                variant="outlined"
                label="Your Name"
                InputLabelProps={{ style: { color: "orange" } }}
                InputProps={{ style: { color: "white", borderColor: "orange" } }}
                style={{ marginBottom: "20px", borderColor: "orange" }}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                variant="outlined"
                label="Mobile No."
                defaultValue="IND +91"
                InputLabelProps={{ style: { color: "orange" } }}
                InputProps={{ style: { color: "white", borderColor: "orange" } }}
                style={{ marginBottom: "20px" }}
              />
            </Grid>

            {/* Email */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                variant="outlined"
                label="Your Email"
                InputLabelProps={{ style: { color: "orange" } }}
                InputProps={{ style: { color: "white" } }}
                style={{ marginBottom: "20px" }}
              />
            </Grid>

            {/* Subject */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                variant="outlined"
                label="Subject"
                InputLabelProps={{ style: { color: "orange" } }}
                InputProps={{ style: { color: "white" } }}
                style={{ marginBottom: "20px" }}
              />
            </Grid>

            {/* Message */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                variant="outlined"
                label="Your Message"
                multiline
                rows={4}
                InputLabelProps={{ style: { color: "orange" } }}
                InputProps={{ style: { color: "white" } }}
                style={{ marginBottom: "20px" }}
              />
            </Grid>
          </Grid>

          {/* Submit Button */}
          <Button
            variant="contained"
            style={{ backgroundColor: "white", color: "#1d1d1d", fontWeight: "bold", padding: "10px 20px" }}
          >
            Submit
          </Button>
        </form>
      </Grid>
    </Grid>
  );
};

export default Servicesprovide;
