import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Divider,
  Typography,
} from "@mui/material";
import React from "react";
import { useTripStore } from "../store/tripStore";

export default function HotelCard({ hotel }) {
    const add = useTripStore((state) => state.add)

  return (
    <Card
      sx={(theme) => ({
        m: "1rem 0",
        border: `1px solid ${theme.palette.secondary.main}`,
      })}
    >
      <CardHeader title={hotel.name} />

      <CardContent>
        {/* Description */}
        <Typography>
          Comfortable stay with modern facilities and great location.
        </Typography>

        <Divider sx={{ my: 1 }} />

        {/* Price */}
        <Typography variant="body2">
          Price per Night: <strong>${hotel.price}</strong>
        </Typography>
      </CardContent>
      <CardActions>
        <Button onClick={() => add("hotels", hotel)}>Add to Trip</Button>
      </CardActions>
    </Card>
  );
}
