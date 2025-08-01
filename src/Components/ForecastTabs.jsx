import React, { useState } from 'react';
import {
  Box,
  Tabs,
  Tab,
  Typography,
  Card,
  CardContent,
  CardMedia
} from '@mui/material';

const ForecastTabs = ({ hourly, daily }) => {
  const [value, setValue] = useState(0);
  const handleTabChange = (event, newValue) => setValue(newValue);

  const renderHourly = () => (
    <Box
      sx={{
        display: 'flex',
        overflowX: 'auto',
        gap: 2,
        py: 2,
        scrollSnapType: 'x mandatory',
        WebkitOverflowScrolling: 'touch',
      }}
    >
      {hourly.slice(0, 12).map((item, index) => {
        const time = new Date(item.dt * 1000).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        });

        return (
          <Box
            key={index}
            sx={{
              minWidth: 90,
              flexShrink: 0,
              scrollSnapAlign: 'start',
            }}
          >
            <Card
              sx={{
                backgroundColor: 'rgba(255,255,255,0.1)',
                color: '#fff',
                textAlign: 'center',
              }}
            >
              <CardContent>
                <Typography variant="body2">{time}</Typography>
                <CardMedia
                  component="img"
                  src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                  alt={item.weather[0].description}
                  sx={{ width: 40, height: 40, mx: 'auto' }}
                />
                <Typography variant="h6">{Math.round(item.main.temp)}°</Typography>
              </CardContent>
            </Card>
          </Box>
        );
      })}
    </Box>
  );

  const renderDaily = () => (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'repeat(2, 1fr)',
          sm: 'repeat(3, 1fr)',
          md: 'repeat(5, 1fr)',
        },
        gap: 2,
      }}
    >
      {daily.map((item, index) => (
        <Card
          key={index}
          sx={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            color: '#fff',
            textAlign: 'center',
          }}
        >
          <CardContent>
            <Typography variant="body2">
              {new Date(item.date).toLocaleDateString(undefined, {
                weekday: 'short',
              })}
            </Typography>
            <CardMedia
              component="img"
              src={`https://openweathermap.org/img/wn/${item.icon}@2x.png`}
              alt={item.description}
              sx={{ width: 50, mx: 'auto' }}
            />
            <Typography variant="h6">
              {item.max}° / {item.min}°
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );

  return (
    <Box sx={{ mt: 4 }}>
      <Tabs
        value={value}
        onChange={handleTabChange}
        variant="scrollable"
        scrollButtons="auto"
        sx={{ mb: 2 }}
      >
        <Tab label="Hourly" />
        <Tab label="5-Day Forecast" />
      </Tabs>

      {value === 0 && renderHourly()}
      {value === 1 && renderDaily()}
    </Box>
  );
};

export default ForecastTabs;
