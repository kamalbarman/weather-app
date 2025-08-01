import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';

const getAQICategory = (aqi) => {
  const levels = ['Good', 'Fair', 'Moderate', 'Poor', 'Very Poor'];
  return levels[aqi - 1] || 'Unknown';
};

const getAQIColor = (aqi) => {
  switch (aqi) {
    case 1: return '#4caf50';   // Good - green
    case 2: return '#cddc39';   // Fair - lime
    case 3: return '#ffeb3b';   // Moderate - yellow
    case 4: return '#ff9800';   // Poor - orange
    case 5: return '#f44336';   // Very Poor - red
    default: return '#9e9e9e';  // Unknown - grey
  }
};

const pollutantOrder = ['pm2_5', 'pm10', 'no2', 'so2', 'o3', 'co'];

const AirQualityCard = ({ data, coords, weather }) => {
  if (!data || !coords || !weather) return null;

  const { aqi } = data.list[0].main;
  const components = data.list[0].components;

  return (
    <Card sx={{ mt: 4, backgroundColor: 'rgba(255,255,255,0.08)', color: '#fff', borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          🌫️ Air Quality Index
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: getAQIColor(aqi),
            fontWeight: 'bold',
            fontSize: '1.1rem',
            mb: 1,
          }}
        >
          AQI: {aqi} ({getAQICategory(aqi)})
        </Typography>

        <Typography variant="body2" sx={{ mt: 1 }}>
          💧 Humidity: {weather.main.humidity}%
        </Typography>

        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 1, mt: 2 }}>
          {pollutantOrder.map((key) => (
            components[key] !== undefined && (
              <Typography key={key} variant="body2">
                {key.toUpperCase()}: {components[key].toFixed(1)} µg/m³
              </Typography>
            )
          ))}
        </Box>

        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            🗺️ Location Map
          </Typography>
          <iframe
            title="map"
            width="100%"
            height="200"
            style={{ border: 0, borderRadius: '10px' }}
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${coords.lon - 0.01},${coords.lat - 0.01},${coords.lon + 0.01},${coords.lat + 0.01}&layer=mapnik&marker=${coords.lat},${coords.lon}`}
            allowFullScreen
          ></iframe>
        </Box>
      </CardContent>
    </Card>
  );
};

export default AirQualityCard;
