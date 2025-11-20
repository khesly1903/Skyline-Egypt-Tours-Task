import React, { useState } from "react";
import CruiseCard from "./CruiseCard";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import {
  Accordion,
  AccordionSummary,
  Button,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

export default function CruisesList({ cruises, cities }) {
  const [cityFilter, setCityFilter] = useState("");
  const [dayFilter, setDayFilter] = useState("");


  const cityTags = cities.map((c) => c.id);


  const cruiseDays = Array.from(
    new Set(cruises.flatMap((c) => c.departureDays))
  );


  const filteredCruises = cruises
    .map((c) => ({
      ...c,
      cityName: cities.find((x) => x.id === c.departureCity)?.name,
    }))
    .filter((c) => (cityFilter ? c.departureCity === cityFilter : true))
    .filter((c) => (dayFilter ? c.departureDays.includes(dayFilter) : true));
  return (
    <Accordion>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        aria-controls="panel1-content"
        id="panel1-header"
      >
        <Typography component="span"  variant="h5">Cruises</Typography>
      </AccordionSummary>
      
      {/* --- CITY FILTER --- */}
      <Typography variant="h6" sx={{ mt: 2, ml: 2 }}>
        Filter by Departure City
      </Typography>

      <Stack direction="row" spacing={1} sx={{ m: 2, flexWrap: "wrap" }}>
        {cityTags.map((city) => (
          <Button
            key={city}
            variant={cityFilter === city ? "contained" : "outlined"}
            onClick={() => setCityFilter(cityFilter === city ? "" : city)}
          >
            {city.toUpperCase()}
          </Button>
        ))}
      </Stack>

      {/* --- DAY FILTER --- */}
      <Typography variant="h6" sx={{ mt: 2, ml: 2 }}>
        Filter by Departure Day
      </Typography>

      <Stack
        direction="row"
        spacing={1}
        sx={{ m: 2, flexWrap: "wrap", gap: "0.5rem" }}
      >
        {cruiseDays.map((day) => (
          <Button
            key={day}
            variant={dayFilter === day ? "contained" : "outlined"}
            onClick={() => setDayFilter(dayFilter === day ? "" : day)}
            sx={{ margin: "1rem" }}
          >
            {day.toUpperCase()}
          </Button>
        ))}
      </Stack>

      {/* --- CRUISE LIST --- */}
      <Paper sx={{ p: "1rem" }}>
        {filteredCruises.length > 0 ? (
          filteredCruises.map((cruise) => (
            <CruiseCard key={cruise.id} cruise={cruise} />
          ))
        ) : (
          <Typography variant="body1" sx={{ ml: 2 }}>
            No cruises found.
          </Typography>
        )}
      </Paper>
    </Accordion>
  );
}
