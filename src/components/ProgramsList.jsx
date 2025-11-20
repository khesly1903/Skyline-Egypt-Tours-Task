import React, { useState } from "react";
import ProgramCard from "./ProgramCard";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import {
  Accordion,
  AccordionSummary,
  Button,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

export default function ProgramsList({ cities, tags }) {
  const [tagFilter, setTagFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");

  const cityTags = ["cairo", "luxor", "aswan"];

  const filteredPrograms = cities
    .flatMap((city) =>
      city.programs.map((program) => ({
        ...program,
        cityName: city.name,
        cityId: city.id,
      }))
    )
    .filter((p) => (cityFilter ? p.cityId === cityFilter : true))
    .filter((p) => (tagFilter ? p.tags.includes(tagFilter) : true));
  return (
    <Accordion>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        aria-controls="panel1-content"
        id="panel1-header"
      >
        <Typography component="span" variant="h5">
          Programs
        </Typography>
      </AccordionSummary>

      {/* --- CITY BUTTONS--- */}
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

      {/* --- TAG BUTTONS --- */}
      <Typography variant="h6" sx={{ mt: 2, ml: 2 }}>
        Filter by Tag
      </Typography>
      <Stack
        direction="row"
        spacing={1}
        sx={{ m: 2, flexWrap: "wrap", gap: "0.5rem" }}
      >
        {tags.map((tag) => (
          <Button
            key={tag}
            variant={tagFilter === tag ? "contained" : "outlined"}
            onClick={() => setTagFilter(tagFilter === tag ? "" : tag)}
            sx={{ margin: "1rem" }}
          >
            {tag.toUpperCase()}
          </Button>
        ))}
      </Stack>

      {/* --- PROGRAMS LIST--- */}
      <Paper sx={{ p: "1rem" }}>
        {filteredPrograms.length > 0 ? (
          filteredPrograms.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))
        ) : (
          <Typography variant="body1" sx={{ ml: 2 }}>
            No programs found.
          </Typography>
        )}
      </Paper>
    </Accordion>
  );
}
