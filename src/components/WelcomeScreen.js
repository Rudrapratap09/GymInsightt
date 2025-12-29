import { Box, Typography } from '@mui/material';

export default function WelcomeScreen() {
  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0f172a',
      }}
    >
      <Typography variant="h3" color="white">
        Welcome to Gym Insight
      </Typography>
    </Box>
  );
}
