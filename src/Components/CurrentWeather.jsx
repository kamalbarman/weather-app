import React from 'react';
import { Box, Typography, Stack } from '@mui/material';

const CurrentWeather = ({ weather }) => {
  if (!weather) return null;

  const {
    name,
    main: { temp, feels_like, temp_min, temp_max },
    weather: [details],
  } = weather;

  const iconUrl = `https://openweathermap.org/img/wn/${details.icon}@4x.png`;

  return (
    <Box sx={{ textAlign: 'center', my: 4 }}>
      <Typography variant="h4" gutterBottom>{name}</Typography>
      <img src={iconUrl} alt={details.description} style={{ width: 120 }} />
      <Typography variant="h2" fontWeight="bold">
        {Math.round(temp)}°C
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
        {details.description}
      </Typography>

      <Stack direction="row" spacing={3} justifyContent="center" mt={2}>
        <Typography variant="body1">Feels like: {Math.round(feels_like)}°C</Typography>
        <Typography variant="body1">Min: {Math.round(temp_min)}°C</Typography>
        <Typography variant="body1">Max: {Math.round(temp_max)}°C</Typography>
      </Stack>
    </Box>
  );
};

export default CurrentWeather;
