import React from 'react';
import { Box, Typography, Grid, Paper } from '@mui/material';

const MetricCard = ({ label, value }) => (
  <Paper elevation={3} sx={{ p: 2, textAlign: 'center', backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff' }}>
    <Typography variant="body2" gutterBottom>{label}</Typography>
    <Typography variant="h6">{value}</Typography>
  </Paper>
);

const WeatherDetails = ({ data }) => {
  if (!data) return null;

  const {
    main: { humidity, pressure },
    wind: { speed },
    visibility,
    sys: { sunrise, sunset },
  } = data;

  const formatTime = (unix) => {
    return new Date(unix * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Box sx={{ my: 4 }}>
      <Grid container spacing={2}>
        <Grid item xs={6} sm={4}>
          <MetricCard label="Humidity" value={`${humidity}%`} />
        </Grid>
        <Grid item xs={6} sm={4}>
          <MetricCard label="Pressure" value={`${pressure} hPa`} />
        </Grid>
        <Grid item xs={6} sm={4}>
          <MetricCard label="Wind Speed" value={`${speed} m/s`} />
        </Grid>
        <Grid item xs={6} sm={4}>
          <MetricCard label="Visibility" value={`${visibility / 1000} km`} />
        </Grid>
        <Grid item xs={6} sm={4}>
          <MetricCard label="Sunrise" value={formatTime(sunrise)} />
        </Grid>
        <Grid item xs={6} sm={4}>
          <MetricCard label="Sunset" value={formatTime(sunset)} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default WeatherDetails;
