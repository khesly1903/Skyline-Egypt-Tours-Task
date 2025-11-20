import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Divider,
  Stack,
  CardActions,
  Button,
} from "@mui/material";
import React from "react";
import { useTripStore } from "../store/tripStore";


export default function TransferCard({ transfer }) {

  const add = useTripStore((state) => state.add)


  return (
    <Card
      sx={(theme) => ({
        m: "1rem 0",
        border: `1px solid ${theme.palette.secondary.main}`,
      })}
    >
      <CardHeader title="Transfer" />

      <CardContent>
        <Stack spacing={1}>
          <Typography>
            <strong>From:</strong> {transfer.from.toUpperCase()}
          </Typography>

          <Typography>
            <strong>To:</strong> {transfer.to.toUpperCase()}
          </Typography>

          <Divider />

          <Typography variant="body2">
            <strong>Price:</strong> ${transfer.price}
          </Typography>
        </Stack>
      </CardContent>
      <CardActions>
        <Button onClick={() => add("transfers", transfer)}>Add to Trip</Button>
      </CardActions>
    </Card>
  );
}
