import {
    Box,
    Typography,
    Container,
} from "@mui/material";

import { motion } from "framer-motion";

const AboutSection = () => {
    return (
        <Box
            id="about"
            sx={{
                py: { xs: 5, md: 10 },
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Background Glow */}
            <Box
                sx={{
                    position: "absolute",
                    top: "20%",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: {
                        xs: 250,
                        md: 450,
                    },
                    height: {
                        xs: 250,
                        md: 450,
                    },
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(124,77,255,0.12) 0%, transparent 70%)",
                    filter: "blur(80px)",
                    zIndex: 0,
                }}
            />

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
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: 1,
                            mb: 4,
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
                            About Me
                        </Typography>
                    </Box>

                    {/* About Text */}
                    <Typography
                        sx={{
                            textAlign: { xs: "justify", md: "center" },
                            color: "text.secondary",
                            fontSize: {
                                xs: "1rem",
                                md: "1rem",
                            },
                            lineHeight: 1.5,
                            letterSpacing: 1,
                            maxWidth: "850px",
                            mx: "auto",
                            position: "relative",
                            zIndex: 2,
                        }}
                    >
                        I’m a passionate Full Stack Developer
                        with over 2 years of experience
                        building modern, scalable, and
                        responsive web applications using
                        the MERN stack. I enjoy creating
                        clean user interfaces, developing
                        efficient backend systems, and
                        solving real-world problems through
                        technology.

                        <br />
                        <br />

                        My focus is on writing clean,
                        maintainable code and delivering
                        seamless user experiences with
                        performance, responsiveness, and
                        modern design in mind. I’m always
                        exploring new technologies and
                        continuously improving my skills to
                        build better digital products.
                    </Typography>
                </motion.div>
            </Container>
        </Box>
    );
};

export default AboutSection;