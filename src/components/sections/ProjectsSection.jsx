import {
  Box,
  Button,
  Grid,
  Paper,
  Typography,
  Stack,
  Container,
} from "@mui/material";

import { motion } from "framer-motion";

import {
  ExternalLink,
  // Github,
} from "lucide-react";
import VisibilityIcon from '@mui/icons-material/Visibility';
import GitHubIcon from '@mui/icons-material/GitHub';

/* ---------------- PROJECTS ---------------- */

const projects = [
  {
    id: 1,
    title: "MaterialsBox",
    description: `Developed a full-scale multi-vendor e-commerce platform for construction materials, 
    including product comparison features across different vendors.`,
    liveUrl: "https://materialsbox.com",
    githubUrl: "#",
    background:
      "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
  },

  {
    id: 2,
    title: "MoodBasket",
    description: `Built a corporate gifts product listing website with detailed product pages and enquiry
       functionality for customer engagement`,
    liveUrl: "https://moodbasket.com/",
    githubUrl: "#",
    background:
      "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
  },

  {
    id: 3,
    title: "MotionsMate",
    description: `Designed and implemented a responsive static website for a graphics design company with
        a clean and professional UI.`,
    liveUrl: "https://motionsmate.com/",
    githubUrl: "#",
    background:
      "linear-gradient(135deg, #fc466b 0%, #3f5efb 100%)",
  },
];

/* ---------------- COMPONENT ---------------- */

const ProjectsSection = () => {
  return (
    <Box
      id="projects"
      sx={{
        py: { xs: 5, md: 10 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        {/* HEADING */}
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
            Projects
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
          A collection of modern web
          applications built using scalable
          technologies and clean UI/UX.
        </Typography>

        {/* PROJECT GRID */}
        <Grid container spacing={4}>
          {projects.map((project, index) => (
            <Grid
              size={{ xs: 12, sm: 6, md: 4 }}
              key={project.id}
            >
              <motion.div
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                style={{ height: "100%" }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    height: "100%",
                    // minHeight: 320,
                    p: {
                      xs: 3,
                      md: 4,
                    },
                    borderRadius: "10px",
                    position: "relative",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent:
                      "space-between",
                    background:
                      project.background,
                    color: "#fff",
                    transition: "0.45s ease",
                    cursor: "pointer",
                    "&:hover": {
                      transform:
                        "translateY(-6px)",
                      boxShadow:
                        "0 30px 70px rgba(0,0,0,0.35)",
                      "& .project-number":
                      {
                        opacity: 0.18,
                        transform:
                          "scale(1.1)",
                      },
                    },
                  }}
                >
                  {/* BIG NUMBER */}
                  {/* <Typography
                    className="project-number"
                    sx={{
                      position: "absolute",
                      top: 5,
                      left: 25,
                      fontSize: {
                        xs: "2rem",
                        md: "3rem",
                      },
                      fontWeight: 800,
                      opacity: 0.08,
                      lineHeight: 1,
                      transition: "0.45s",
                    }}
                  >
                    0{index + 1}
                  </Typography> */}

                  {/* TOP */}
                  <Box
                    sx={{
                      position: "relative",
                      zIndex: 2,
                    }}
                  >
                    {/* SMALL LABEL */}
                    {/* <Typography
                      sx={{
                        fontSize: "0.8rem",
                        textTransform:
                          "uppercase",
                        letterSpacing: 1.5,
                        fontWeight: 600,
                        opacity: 0.8,
                        mb: 3,
                      }}
                    >
                      Featured Project
                    </Typography> */}

                    {/* TITLE */}
                    <Typography
                      variant="h4"
                      fontWeight={700}
                      sx={{
                        fontSize: {
                          xs: "1rem",
                          md: "1.6rem",
                        },
                        lineHeight: 1.2,
                        fontWeight: 600,
                        mb: 1
                      }}
                    >
                      {project.title}
                    </Typography>

                    {/* DESCRIPTION */}
                    <Typography
                      mt={3}
                      sx={{
                        // lineHeight: 1,
                        letterSpacing: 1,
                        opacity: 0.9,
                        fontSize: {
                          xs: "0.95rem",
                          md: "1rem",
                        },
                      }}
                    >
                      {project.description}
                    </Typography>
                  </Box>

                  {/* BOTTOM */}
                  <Stack
                    direction="row"
                    spacing={2}
                    sx={{
                      position: "relative",
                      zIndex: 2,
                      mt: 4
                    }}
                  >
                    {/* LIVE */}
                    <Button
                      component="a"
                      href={project.liveUrl}
                      target="_blank"
                      endIcon={
                        <VisibilityIcon
                          size={18}
                        />
                      }
                      sx={{
                        flex: 1,
                        py: 1.2,
                        borderRadius:
                          "10px",
                        background:
                          "rgba(255,255,255,0.14)",
                        backdropFilter:
                          "blur(12px)",
                        color: "#fff",
                        border:
                          "1px solid rgba(255,255,255,0.18)",
                        textTransform:
                          "none",
                        fontWeight: 600,
                        "&:hover": {
                          background:
                            "rgba(255,255,255,0.22)",
                        },
                      }}
                    >
                      View
                    </Button>

                    {/* GITHUB */}
                    <Button
                      component="a"
                      href={project.githubUrl}
                      target="_blank"
                      endIcon={
                        <GitHubIcon size={18} />
                      }
                      sx={{
                        flex: 1,
                        py: 1.2,
                        borderRadius:
                          "10px",
                        background:
                          "rgba(0,0,0,0.18)",
                        backdropFilter:
                          "blur(12px)",
                        color: "#fff",
                        border:
                          "1px solid rgba(255,255,255,0.12)",
                        textTransform:
                          "none",
                        fontWeight: 600,
                        "&:hover": {
                          background:
                            "rgba(0,0,0,0.28)",
                        },
                      }}
                    >
                      GitHub
                    </Button>
                  </Stack>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default ProjectsSection;