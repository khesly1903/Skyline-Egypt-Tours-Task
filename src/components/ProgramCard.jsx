import {
  Card,
  CardContent,
  CardHeader,
  Divider,
  Chip,
  Stack,
  Typography,
  Collapse,
  CardActions,
  IconButton,
  Button,
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import { useTripStore } from "../store/tripStore";

export default function ProgramCard({ program }) {

  const add = useTripStore((state) => state.add)
  return (
    <Card
      sx={(theme) => ({
        m: "1rem 0",
        border: `1px solid ${theme.palette.secondary.main}`,
      })}
    >
      <CardHeader title={program.name} />

      <CardContent>
        {/* Description */}

        <Typography>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Facilis
          deserunt enim, amet maiores esse nostrum exercitationem ducimus
          necessitatibus explicabo odit!{" "}
        </Typography>

        <Divider sx={{ my: 1 }} />

        {/* Tags */}
        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", mb: 1 }}>
          {program.tags.map((tag) => (
            <Chip key={tag} label={tag} size="small" />
          ))}
        </Stack>

        <Divider sx={{ my: 1 }} />

        {/* Price */}
        <Typography variant="body2">Price: ${program.price}</Typography>
      </CardContent>
      <CardActions>
        <Button onClick={() => add("programs", program)}>Add to Trip</Button>
      </CardActions>
    </Card>
  );
}
