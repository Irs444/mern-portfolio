import {
    Box,
    Typography,
    Button,
    Container,
    Stack,
} from "@mui/material";

import { motion } from "framer-motion";

import { ArrowRight } from "lucide-react";

const CTASection = () => {
    return (
        <Box
            sx={{
                py: {
                    xs: 12,
                    md: 18,
                },

                position: "relative",

                overflow: "hidden",

                background:
                    "linear-gradient(135deg, #071028 0%, #0a0f1f 100%)",
            }}
        >
            {/* ---------------- BACKGROUND EFFECTS ---------------- */}

            {/* LEFT GLOW */}
            <Box
                component={motion.div}
                animate={{
                    x: [0, 40, 0],
                    y: [0, -20, 0],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                sx={{
                    position: "absolute",

                    top: -120,
                    left: -100,

                    width: 350,
                    height: 350,

                    borderRadius: "50%",

                    background:
                        "radial-gradient(circle, rgba(124,77,255,0.25) 0%, transparent 70%)",

                    filter: "blur(90px)",
                }}
            />

            {/* RIGHT GLOW */}
            <Box
                component={motion.div}
                animate={{
                    x: [0, -50, 0],
                    y: [0, 30, 0],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                sx={{
                    position: "absolute",

                    bottom: -120,
                    right: -100,

                    width: 420,
                    height: 420,

                    borderRadius: "50%",

                    background:
                        "radial-gradient(circle, rgba(0,229,255,0.16) 0%, transparent 70%)",

                    filter: "blur(100px)",
                }}
            />

            {/* GRID OVERLAY */}
            {/* <Box
        sx={{
          position: "absolute",
          inset: 0,

          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,

          backgroundSize: "70px 70px",

          maskImage:
            "radial-gradient(circle at center, black 30%, transparent 90%)",
        }}
      /> */}

            {/* FLOATING DOTS */}
            {/* {[...Array(20)].map((_, index) => (
        <Box
          key={index}
          component={motion.div}
          animate={{
            y: [0, -25, 0],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 3 + index * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          sx={{
            position: "absolute",

            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,

            width:
              Math.random() * 4 + 2,

            height:
              Math.random() * 4 + 2,

            borderRadius: "50%",

            background:
              index % 2 === 0
                ? "#7c4dff"
                : "#00e5ff",

            boxShadow:
              index % 2 === 0
                ? "0 0 18px #7c4dff"
                : "0 0 18px #00e5ff",
          }}
        />
      ))} */}

            {/* PREMIUM FLOATING PARTICLES */}

            {[...Array(18)].map((_, index) => {
                const size =
                    Math.random() * 8 + 4;

                return (
                    <Box
                        key={index}
                        component={motion.div}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0.3, 1, 0.3],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: 4 + Math.random() * 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: index * 0.2,
                        }}
                        sx={{
                            position: "absolute",
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            width: size,
                            height: size,
                            borderRadius: "50%",
                            background:
                                index % 2 === 0
                                    ? "#7c4dff"
                                    : "#00e5ff",
                            opacity: 0.7,
                            filter: "blur(0.5px)",
                            boxShadow:
                                index % 2 === 0
                                    ? `
              0 0 10px rgba(124,77,255,0.8),
              0 0 20px rgba(124,77,255,0.5),
              0 0 40px rgba(124,77,255,0.25)
            `
                                    : `
              0 0 10px rgba(0,229,255,0.8),
              0 0 20px rgba(0,229,255,0.5),
              0 0 40px rgba(0,229,255,0.25)
            `,
                            zIndex: 1,
                        }}
                    />
                );
            })}

            {/* ---------------- CONTENT ---------------- */}

            <Container maxWidth="md">
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 60,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: 0.7,
                    }}
                    viewport={{ once: true }}
                >
                    <Box
                        sx={{
                            position: "relative",
                            textAlign: "center",
                            zIndex: 2,
                        }}
                    >
                        {/* SMALL TAG */}
                        <Typography
                            sx={{
                                color: "#7c4dff",
                                fontWeight: 700,
                                letterSpacing: 4,
                                textTransform: "uppercase",
                                fontSize: "0.90rem",
                                mb: 3,
                            }}
                        >
                            Let's Build Together
                        </Typography>

                        {/* HEADING */}
                        <Typography
                            variant="h2"
                            sx={{
                                fontSize: {
                                    xs: "1.5rem",
                                    sm: "2rem",
                                    md: "3rem",
                                },
                                // lineHeight: 1.1,
                                color: "#fff",
                                maxWidth: "900px",
                                mx: "auto",
                                fontWeight: 600
                            }}
                        >
                            Have a Project Idea?
                            <br />
                            Let’s Create Something Amazing
                        </Typography>

                        {/* DESCRIPTION */}
                        <Typography
                            sx={{
                                mt: 4,
                                color:
                                    "rgba(255,255,255,0.7)",
                                fontSize: {
                                    xs: "1rem",
                                    md: "1.15rem",
                                },
                                letterSpacing: 1,
                                maxWidth: "720px",
                                mx: "auto",
                            }}
                        >
                            I’m always open to discussing
                            new opportunities, creative
                            ideas, and ambitious projects.
                            Let’s collaborate and build
                            modern digital experiences
                            together.
                        </Typography>

                        {/* BUTTONS */}
                        <Stack
                            direction={{
                                xs: "column",
                                sm: "row",
                            }}
                            spacing={2}
                            sx={{
                                justifyContent: "center",
                                mt: 4
                            }}
                        >
                            {/* PRIMARY */}
                            <Button
                                variant="contained"
                                endIcon={
                                    <ArrowRight size={20} />
                                }
                                onClick={() => {
                                    const section =
                                        document.getElementById(
                                            "contact"
                                        );

                                    if (section) {
                                        section.scrollIntoView({
                                            behavior: "smooth",
                                            block: "start",
                                        });
                                    }
                                }}
                                sx={{
                                    px: 4,
                                    py: 1.8,
                                    borderRadius: "8px",
                                    textTransform: "none",
                                    fontWeight: 700,
                                    fontSize: "1rem",
                                    background:
                                        "linear-gradient(135deg,#7c4dff,#9333ea)",
                                    // boxShadow:
                                    //     "0 15px 40px rgba(124,77,255,0.35)",
                                    transition: "0.35s ease",
                                    "&:hover": {
                                        transform:
                                            "translateY(-4px)",
                                        // boxShadow:
                                        //     "0 20px 50px rgba(124,77,255,0.45)",
                                    },
                                }}
                            >
                                Let’s Work Together
                            </Button>
                        </Stack>
                    </Box>
                </motion.div>
            </Container>
        </Box>
    );
};

export default CTASection;