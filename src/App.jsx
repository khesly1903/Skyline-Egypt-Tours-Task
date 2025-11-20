import React, { useState } from "react";
import { Box, CssBaseline, ThemeProvider, Typography } from "@mui/material";
import ProgramsList from "./components/ProgramsList";
import data from "./data.json";
import CruisesList from "./components/CruisesList";
import TransfersList from "./components/TransfersList";
import HotelsList from "./components/HotelsList";
import { lightTheme, darkTheme } from "./theme";
import MUIToggle from "./components/MUIToggle";
import TripPlan from "./components/TripPlan";
import { Toaster } from "react-hot-toast";

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      <Toaster position="top-center" reverseOrder={false} />
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <MUIToggle checked={darkMode} onChange={toggleTheme} />
      </Box>

      <Box sx={{ display: "flex" }}>
        <Box sx={{ p: 4, width: "100%" }}>
          <Typography variant="h4" sx={{ mb: 3 }}>
            Plan your trip
          </Typography>

          <ProgramsList cities={data.cities} tags={data.tags} />
          <CruisesList cruises={data.cruises} cities={data.cities} />
          <TransfersList transfers={data.transfers} />

          <HotelsList cities={data.cities} cityTags={data["city-tags"]} />
        </Box>

        <Box sx={{ p: 4, width: "100%" }}>
          <Box
            sx={{
              width: "100%",
              height: "100vh",
              position: "sticky",
              top: "1rem",
            }}
          >
            <Typography variant="h4" sx={{ mb: 3 }}>
              Your Trip
            </Typography>
            <TripPlan />
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
