import { Box, Button, Stack, Typography } from "@mui/material";
import FlightTakeoffRoundedIcon from "@mui/icons-material/FlightTakeoffRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

import { useNavigate } from "react-router-dom";

function WelcomeSection() {
  const navigate = useNavigate();

  return (
    <Box
      className="page-transition"
      sx={{
        position: "relative",
        overflow: "hidden",
        p: { xs: 3, md: 4 },
        borderRadius: 4,
        background:
          "linear-gradient(115deg, rgba(113,129,107,0.13), rgba(216,191,163,0.22))",
        border: 1,
        borderColor: "rgba(113,129,107,0.15)",
      }}
    >
      {/* Decorative Shapes */}
      <Box
        sx={{
          position: "absolute",
          width: 240,
          height: 240,
          borderRadius: "50%",
          backgroundColor: "rgba(113,129,107,0.08)",
          right: { xs: -100, md: 90 },
          top: -130,
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 180,
          height: 180,
          borderRadius: "50%",
          backgroundColor: "rgba(216,191,163,0.2)",
          right: { xs: 30, md: 250 },
          bottom: -130,
          pointerEvents: "none",
        }}
      />

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={3}
        sx={{ position: "relative", zIndex: 1 , alignItems:{xs:"flex-start" , sm:"center"} ,justifyContent:"space-between"}}
      >
        <Box sx={{ maxWidth: 540 }}>
          <Stack
            direction="row"
            spacing={1}
            sx={{ mb: 2 , alignItems:"center"}}
          >
            <FlightTakeoffRoundedIcon
              sx={{ color: "primary.main", fontSize: 20 }}
            />

            <Typography
              variant="overline"
              sx={{
                color: "primary.dark",
                fontWeight: 700,
                letterSpacing: 1.5,
              }}
            >
              YOUR NEXT ADVENTURE STARTS HERE
            </Typography>
          </Stack>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: "text.primary",
              letterSpacing: -1,
              lineHeight: 1.2,
              mb: 1.5,
              fontSize: { xs: "1.7rem", md: "2.2rem" },
            }}
          >
            Welcome back, Traveler!
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "text.secondary",
              maxWidth: 430,
              lineHeight: 1.8,
            }}
          >
            Every journey begins with a dream. Where will yours take you next?
          </Typography>

          <Button
            variant="contained"
            endIcon={<ArrowForwardRoundedIcon />}
            onClick={() => navigate("/discover")}
            className="interactive-button"
            sx={{
              mt: 3,
              px: 2.5,
              py: 1.2,
              borderRadius: 2.5,
              textTransform: "none",
              fontWeight: 600,
              boxShadow: "0 5px 14px rgba(79,96,74,0.18)",
              "&:hover": {
                boxShadow: "0 8px 18px rgba(79,96,74,0.25)",
              },
            }}
          >
            Explore Destinations
          </Button>
        </Box>

        {/* Decorative Travel Icon */}
        <Box
          sx={{
            width: { xs: 76, sm: 116 },
            height: { xs: 76, sm: 116 },
            flexShrink: 0,
            mr: { xs: 0, sm: 3 },
            alignSelf: { xs: "flex-end", sm: "center" },
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "primary.main",
            backgroundColor: "rgba(255,255,255,0.65)",
            border: 1,
            borderColor: "rgba(113,129,107,0.15)",
            boxShadow: "0 12px 30px rgba(41,45,40,0.06)",
            animation: "travelFloat 4s ease-in-out infinite",
            "@keyframes travelFloat": {
              "0%, 100%": {
                transform: "translateY(0) rotate(-5deg)",
              },
              "50%": {
                transform: "translateY(-9px) rotate(5deg)",
              },
            },
          }}
        >
          <FlightTakeoffRoundedIcon
            sx={{ fontSize: { xs: 38, sm: 58 } }}
          />
        </Box>
      </Stack>
    </Box>
  );
}

export default WelcomeSection;
