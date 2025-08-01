import React, { useState } from 'react';
import { AppBar, Toolbar, TextField, Button, Stack } from '@mui/material';
import './Header.css'; // ✅ Import your CSS

const cities = ['Delhi', 'Mumbai', 'Hyderabad', 'Bangalore'];

const Header = ({ onSearch }) => {
  const [city, setCity] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
      setCity('');
    }
  };

  return (
   <AppBar position="static" className="custom-header" color="transparent" elevation={0}>

  <Toolbar sx={{ flexDirection: 'column', alignItems: 'stretch' }}>
    <form onSubmit={handleSearch} className="custom-search">
      <TextField
        label="Search for location"
        variant="outlined"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        size="small"
        fullWidth
        sx={{ my: 1 }}
      />
    </form>

    <Stack
      direction="row"
      spacing={2}
      sx={{ mt: 1, flexWrap: 'wrap' }}
      className="city-buttons"
    >
      {cities.map((c) => (
        <Button key={c} onClick={() => onSearch(c)} variant="outlined" size="small">
          {c}
        </Button>
      ))}
    </Stack>
  </Toolbar>
</AppBar>

  );
};

export default Header;
