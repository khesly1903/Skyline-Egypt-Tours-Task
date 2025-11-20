import { Box, Typography, Chip, Paper, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useTripStore } from "../store/tripStore";
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineItem,
  TimelineSeparator,
} from "@mui/lab";

function TripLine({ data, color }) {
  return (
    <>
      {data.stay ? (
        <Timeline
          sx={{
            m: 0,
            pt: 0,
            "& .MuiTimelineItem-root": { minHeight: 50 },
          }}
        >
          <TimelineItem>
            <TimelineSeparator>
              <TimelineDot color={color} />
            </TimelineSeparator>
            <TimelineContent>{data.stay}</TimelineContent>
          </TimelineItem>
        </Timeline>
      ) : (
        <Timeline
          sx={{
            m: 0,
            p: 0,
            "& .MuiTimelineItem-root": { minHeight: 50 },
          }}
        >
          <TimelineItem>
            <TimelineSeparator>
              <TimelineDot color={color} />
              <TimelineConnector />
            </TimelineSeparator>
            <TimelineContent>{data.from}</TimelineContent>
          </TimelineItem>

          <TimelineItem>
            <TimelineSeparator>
              <TimelineDot color={color} />
            </TimelineSeparator>
            <TimelineContent>{data.to}</TimelineContent>
          </TimelineItem>
        </Timeline>
      )}
    </>
  );
}
const categoryColors = {
  program: "primary",
  transfer: "secondary",
  cruise: "error",
  hotel: "success",
};

export default function TripPlan() {
  const trip = useTripStore((s) => s.trip);
  const remove = useTripStore((s) => s.remove);
  const cost = useTripStore((s) => s.cost);

  if (trip.length === 0)
    return (
      <Typography color="text.secondary">
        No items added to your trip yet.
      </Typography>
    );

  return (
    <>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Total Cost: ${cost}
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          width: "100",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        {trip.map((item) => {
          const color = categoryColors[item.type] || "primary";

          return (
            <Box
              sx={{
                width:
                  item.type === "hotel" || item.type === "program"
                    ? "48%"
                    : "100%",
              }}
            >
              <Paper
                key={item.uniqueTripId}
                sx={{
                  p: "1rem",
                  height: "12rem",
                  borderRadius: "12px",
                  borderLeft: `4px solid`,
                  borderColor: `${color}.main`,
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
                  transition: "0.25s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 4px 18px rgba(0,0,0,0.15)",
                  },
                }}
              >
                {/* Left side — Info */}
                <Box sx={{ flex: 1 }}>
                  <Chip
                    label={item.category.toUpperCase()}
                    size="small"
                    color={color}
                    sx={{ mb: 1, fontWeight: 600 }}
                  />

                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {item.name}
                  </Typography>

                  {item.price && (
                    <Typography
                      variant="body1"
                      sx={{ mt: 0.5, color: "text.secondary" }}
                    >
                      ${item.price}
                    </Typography>
                  )}
                </Box>

                <Box
                  sx={{
                    width: "30%",
                    display: "flex",
                    justifyContent: "flex-start",
                  }}
                >
                  <TripLine data={item} color={color} />
                </Box>

                {/* Right — Delete button */}
                <IconButton
                  onClick={() => remove(item.category, item.uniqueTripId)}
                  color="error"
                  sx={{
                    "&:hover": {
                      backgroundColor: "rgba(255,0,0,0.1)",
                    },
                  }}
                >
                  <DeleteIcon />
                </IconButton>
              </Paper>
            </Box>
          );
        })}
      </Box>
    </>
  );
}
