import React, { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  Button,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import HotelCard from "./HotelCard";

export default function HotelsList({ cities, cityTags }) {
  const [cityFilter, setCityFilter] = useState("");

  let allHotels = cities.flatMap((city) =>
    city.hotels.map((hotel) => ({
      ...hotel,
      cityName: city.name,
      cityId: city.id,
    }))
  );

  if (cityFilter) {
    allHotels = allHotels.filter((h) => h.cityId === cityFilter);
  }

  return (
    <Accordion>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        aria-controls="panel1-content"
        id="panel1-header"
      >
        <Typography component="span" variant="h5">
          Hotels
        </Typography>
      </AccordionSummary>
      {/* --- CITY FILTER--- */}
      <Typography variant="h6" sx={{ mt: 2, ml: 2 }}>
        Filter by City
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

      {/* --- HOTEL LIST --- */}
      <Paper sx={{ p: "1rem" }}>
        {allHotels.length > 0 ? (
          allHotels.map((hotel) => <HotelCard key={hotel.id} hotel={hotel} />)
        ) : (
          <Typography variant="body1" sx={{ ml: 2 }}>
            No hotels found.
          </Typography>
        )}
      </Paper>
    </Accordion>
  );
}
