import React from 'react';
import { Card, CardContent, Typography, CircularProgress, Box, Grid } from '@mui/material';

const WeatherCard = ({ weather, loading }) => {
  if (loading) {
    return (
      <Card sx={{ mb: 4, textAlign: 'center', py: 4 }}>
        <CircularProgress />
      </Card>
    );
  }

  if (!weather) return null;

  const { name, sys, main, weather: w, wind } = weather;
  const icon = w[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    <Card sx={{ mb: 4, p: 2 }}>
      <CardContent>
        <Box textAlign="center">
          <Typography variant="h4">{name}, {sys.country}</Typography>
          <img src={iconUrl} alt={w[0].description} />
          <Typography variant="h5">{Math.round(main.temp)}°C</Typography>
          <Typography variant="subtitle1" sx={{ textTransform: 'capitalize' }}>
            {w[0].description}
          </Typography>
        </Box>

        <Grid container spacing={2} sx={{ mt: 2 }}>
          <Grid item xs={6}>
            <Typography><strong>Feels like:</strong> {Math.round(main.feels_like)}°C</Typography>
            <Typography><strong>Humidity:</strong> {main.humidity}%</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography><strong>Pressure:</strong> {main.pressure} hPa</Typography>
            <Typography><strong>Wind:</strong> {wind.speed} m/s</Typography>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default WeatherCard;
