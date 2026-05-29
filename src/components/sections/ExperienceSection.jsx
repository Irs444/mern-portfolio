import {
  Box,
  Typography,
  Grid,
  Stack,
  Container,
  List,
  ListItem,
  ListItemText,
  ListItemIcon
} from "@mui/material";

import { motion } from "framer-motion";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

const experiences = [
  {
    company: "GAVIRAL GAMTECH PVT. LTD.",
    role: "Web Developer",
    duration: "Sep 2024 - Present",
    description: (
      <List>
        {[
          `Develop frontend screens using React.js, Next.js Redux, and frameworks`,
          `Handle complete REST API integration, authentication flows, and data management.`,
          `Build new backend APIs in Node.js/Express with structured routing and MongoDB models.`,
          `Build new backend APIs in Node.js/Express with structured routing and MongoDB models.`,
          `Build new backend APIs in Node.js/Express with structured routing and MongoDB models.`,
          `Troubleshoot issues, test deployments, and support the team in delivering end-to-end MERN stack features`,
        ].map((value, index) => (
          <ListItem
            key={index}
            disablePadding
            sx={{
              alignItems: "flex-start",
              mb: 1,
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 22,
                mt: "8px",
                // color: "#7c4dff",
                color: "text.secondary"
              }}
            >
              <FiberManualRecordIcon sx={{ fontSize: 9 }} />
            </ListItemIcon>
            <ListItemText
              secondary={value}
              sx={{
                m: 0,
                "& .MuiTypography-root":
                {
                  lineHeight: 1.8,
                  color: "text.secondary",
                },
              }}
            />
          </ListItem>
        ))}
      </List>
    )
  },

  {
    company: "DIGIPODIUM",
    role: "Mern- Internship",
    duration: "Jan 2024 – Jun 2024",
    description: (
      <List>
        {[
          `Worked extensively with MERN Stack.`,
          `Successfully developed & deployed 10+ web applications`,
          `Gained proficiency in MongoDB, Express.js, React.js, Node.js`,
          `Improved UI/UX and enhanced existing features for better performance`,
          `Strengthened problem-solving, teamwork, and realworld development skills`,
          `Built a solid foundation in full-stack development`,
        ].map((value, index) => (
          <ListItem
            key={index}
            disablePadding
            sx={{
              alignItems: "flex-start",
              mb: 1,
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 22,
                mt: "8px",
                // color: "#7c4dff",
                color: "text.secondary"
              }}
            >
              <FiberManualRecordIcon sx={{ fontSize: 9 }} />
            </ListItemIcon>
            <ListItemText
              secondary={value}
              sx={{
                m: 0,
                "& .MuiTypography-root":
                {
                  lineHeight: 1.8,
                  color: "text.secondary",
                },
              }}
            />
          </ListItem>
        ))}
      </List>
    )
  },
];

const education = [
  {
    institute: "BABU BANARASI DAS NATIONAL INSTITUTE OF TECHNOLOGY AND MANAGEMENT",
    degree: "B.Tech in Electrical Engineering",
    duration: "2017-2021",
  },

  {
    institute: "RANI LAXMI BAI MEMORIAL SENIOR SECONDARY SCHOOL",
    degree: "Intermediate",
    duration: "2015-2016",
  },
  {
    institute: "RANI LAXMI BAI MEMORIAL SENIOR SECONDARY SCHOOL",
    degree: "High School",
    duration: "2013-2014",
  },
];

const TimelineItem = ({
  title,
  subtitle,
  duration,
  description,
}) => {
  return (
    <Box
      sx={{
        position: "relative",
        pl: 5,
        pb: 8,
        "&:last-child": {
          pb: 0,
        },

        /* TIMELINE LINE */
        "&::before": {
          content: '""',
          position: "absolute",
          left: 8,
          top: 14,
          // height: "calc(100% - 32px)",
          height: '100%',
          width: "2px",
          background:
            "rgba(255,255,255,0.08)",
        },

        /* REMOVE EXTRA LINE FROM LAST ITEM */
        // "&:last-child::before": {
        //   display: "none",
        // },
      }
      }
    >
      {/* DOT */}
      < Box
        sx={{
          position: "absolute",
          left: 0,
          top: 6,
          width: 18,
          height: 18,
          borderRadius: "50%",
          // background: "#e8c27a",
          background: "#7c4dff",
          boxShadow:
            "0 0 0 6px rgba(232,194,122,0.08)",
        }}
      />

      {/* TITLE */}
      <Typography
        variant="h4"
        sx={{
          fontSize: {
            xs: "1rem",
            md: "1.5rem",
          },
          fontWeight: 600
        }}
      >
        {title}
      </Typography>

      {/* SUBTITLE */}
      <Typography
        variant="body1"
        sx={{ color: "#f5f5f5" }}
      >
        {subtitle}
      </Typography>

      {/* DATE */}
      <Typography
        sx={{
          mt: 1,
          color: "rgba(255,255,255,0.45)",
          letterSpacing: 2,
          textTransform: "uppercase",
          fontSize: "0.8rem",
        }}
      >
        {duration}
      </Typography>

      {/* DESC */}
      <Box>{description}</Box>
    </Box >
  );
};

const ExperienceSection = () => {
  return (
    <Box
      id="experience"
      sx={{
        py: { xs: 5, md: 10 },
        background:
          "linear-gradient(to right, #0f172a, #111827, #111827)",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 1,
            mb: 2,
          }}
        >
          {/* Small Gradient Line */}
          <Box
            sx={{
              width: 40,
              height: 4,
              // mx: "auto",
              borderRadius: 10,
              background:
                "linear-gradient(135deg, #7c4dff, #00e5ff)",
              boxShadow:
                "0 4px 20px rgba(124,77,255,0.35)",
            }}
          />

          {/* Heading */}
          <Typography
            variant="h3"
            fontWeight={700}
            sx={{
              fontSize: {
                xs: "1.5rem",
                md: "2rem",
              },
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            Experience
          </Typography>
        </Box>

        <Typography
          sx={{
            color: "text.secondary",
            textAlign: "center",
            mb: 4,
            letterSpacing: 1
          }}
        >
          My professional journey building
            scalable and modern web
            applications.
        </Typography>

        <Grid container spacing={3} sx={{ mt: 2 }}>
          {/* EXPERIENCE */}
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <motion.div
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
              }}
              viewport={{ once: true }}
            >
              <Typography
                sx={{
                  mb: 5,
                  color: "#fff",
                  letterSpacing: 3,
                  fontSize: "0.95rem",
                  textTransform:
                    "uppercase",
                  fontWeight: 600,
                }}
              >
                Experience
              </Typography>

              <Stack>
                {experiences.map(
                  (item) => (
                    <TimelineItem
                      key={item.company}
                      title={item.company}
                      subtitle={item.role}
                      duration={item.duration}
                      description={
                        item.description
                      }
                    />
                  )
                )}
              </Stack>
            </motion.div>
          </Grid>

          {/* EDUCATION */}
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <motion.div
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: 0.2,
              }}
              viewport={{ once: true }}
            >
              <Typography
                sx={{
                  mb: 5,
                  color: "#fff",
                  letterSpacing: 3,
                  fontSize: "0.95rem",
                  textTransform:
                    "uppercase",
                  fontWeight: 600,
                }}
              >
                Education
              </Typography>

              <Stack>
                {education.map(
                  (item) => (
                    <TimelineItem
                      key={item.institute}
                      title={item.institute}
                      subtitle={item.degree}
                      duration={item.duration}
                      // description={
                      //   item.description
                      // }
                    />
                  )
                )}
              </Stack>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ExperienceSection;