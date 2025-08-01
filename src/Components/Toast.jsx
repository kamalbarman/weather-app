import React, { useState, useEffect } from 'react';
import { Snackbar, Alert } from '@mui/material';

const Toast = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => setOpen(false);

  return (
    <Snackbar open={open} autoHideDuration={3000} onClose={handleClose}>
      <Alert severity="success" onClose={handleClose}>
        Weather Loaded Successfully!
      </Alert>
    </Snackbar>
  );
};

export default Toast;
