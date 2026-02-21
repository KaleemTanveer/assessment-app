import { Box, CircularProgress, Typography, Stack } from "@mui/material";
import Logo from "../assets/icons/Logo.svg?react";

const styles = {
  overlay: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    bgcolor: (theme) => theme.palette.background.paper,
  },
  logoContainer: {
    animation: "pulse 2s infinite ease-in-out",
    "@keyframes pulse": {
      "0%": { transform: "scale(1)", opacity: 0.8 },
      "50%": { transform: "scale(1.1)", opacity: 1 },
      "100%": { transform: "scale(1)", opacity: 0.8 },
    },
  },
  progress: {
    color: (theme) => theme.palette.primary.accent,
  },
  text: {
    fontWeight: 600,
    color: (theme) => theme.palette.primary.main,
    letterSpacing: "0.02em",
  },
};

const SplashScreen = () => {
  return (
    <Box sx={styles.overlay}>
      <Stack spacing={3} alignItems="center">
        <Box sx={styles.logoContainer}>
          <Logo width={80} height={80} />
        </Box>
        <Stack direction="row" spacing={2} alignItems="center">
          <CircularProgress size={20} thickness={5} sx={styles.progress} />
          <Typography variant="h6" sx={styles.text}>
            Loading Experience...
          </Typography>
        </Stack>
      </Stack>
    </Box>
  );
};

export default SplashScreen;
