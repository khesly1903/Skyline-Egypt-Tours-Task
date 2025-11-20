import {
  Card,
  CardHeader,
  CardContent,
  Divider,
  Chip,
  Stack,
  Typography,
  CardActions,
  Button,
} from "@mui/material";
import React from "react";
import { useTripStore } from "../store/tripStore";

export default function CruiseCard({ cruise }) {
  const add = useTripStore((state) => state.add);

  return (
    <Card
      sx={(theme) => ({
        m: "1rem 0",
        border: `1px solid ${theme.palette.secondary.main}`,
      })}
    >
      <CardHeader title={cruise.name} />

      <CardContent>
        {/* Description */}
        <Typography>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Enim aliquid
          quam aspernatur fugiat voluptatem neque error dignissimos perferendis
          possimus iure?
        </Typography>

        <Divider sx={{ my: 1 }} />

        {/* Departure City + Days */}
        <Stack spacing={0.5} sx={{ mb: 1 }}>
          <Typography variant="body2">
            <strong>Departure:</strong> {cruise.departureCity.toUpperCase()}
          </Typography>

          <Typography variant="body2">
            <strong>Departure Days:</strong>{" "}
            {cruise.departureDays.map((d) => d.toUpperCase()).join(", ")}
          </Typography>

          <Typography variant="body2">
            <strong>Duration:</strong> {cruise.durationDays} DAYS
          </Typography>
        </Stack>

        <Divider sx={{ my: 1 }} />

        {/* Tags (optional) */}
        {cruise.tags && cruise.tags.length > 0 && (
          <>
            <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", mb: 1 }}>
              {cruise.tags.map((tag) => (
                <Chip key={tag} label={tag} size="small" />
              ))}
            </Stack>
            <Divider sx={{ my: 1 }} />
          </>
        )}

        {/* Price */}
        <Typography variant="body2">
          <strong>Total Price:</strong> ${cruise.price}
        </Typography>
      </CardContent>
      <CardActions>
        <Button onClick={() => add("cruises", cruise)}>Add to Trip</Button>
      </CardActions>
    </Card>
  );
}
