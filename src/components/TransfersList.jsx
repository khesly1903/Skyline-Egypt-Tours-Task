import React, { useState } from "react";
import {
  Button,
  Stack,
  Typography,
  Paper,
  Accordion,
  AccordionSummary,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import TransferCard from "./TransferCard";

export default function TransfersList({ transfers }) {
  const [cityFilter, setCityFilter] = useState("");


  const cityOptions = [...new Set(transfers.flatMap((t) => [t.from, t.to]))];


  const filteredTransfers =
    cityFilter === ""
      ? transfers
      : transfers.filter((t) => t.from === cityFilter || t.to === cityFilter);



  return (
    <Accordion>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        aria-controls="panel1-content"
        id="panel1-header"
      >
        <Typography component="span" variant="h5">Transfers</Typography>
      </AccordionSummary>

      {/* CITY BUTTONS */}
      <Typography variant="h6" sx={{ mt: 2, ml: 2 }}>
        Filter by City
      </Typography>

      <Stack direction="row" spacing={1} sx={{ m: 2, flexWrap: "wrap" }}>
        {cityOptions.map((city) => (
          <Button
            key={city}
            variant={cityFilter === city ? "contained" : "outlined"}
            onClick={() => setCityFilter(cityFilter === city ? "" : city)}
          >
            {city.toUpperCase()}
          </Button>
        ))}
      </Stack>

      {/* TRANSFERS LIST */}
      <Paper sx={{ p: "1rem" }}>
        {filteredTransfers.length > 0 ? (
          filteredTransfers.map((t) => <TransferCard key={t.id} transfer={t} />)
        ) : (
          <Typography sx={{ ml: 2 }}>No transfers found.</Typography>
        )}
      </Paper>
    </Accordion>
  );
}
