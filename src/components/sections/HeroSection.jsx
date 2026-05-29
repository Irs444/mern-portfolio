import {
    Box,
    Typography,
    Button,
    Stack,
    Avatar
} from '@mui/material'

import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FacebookIcon from '@mui/icons-material/Facebook';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import SocialLinks from '../SocialLinks';
import DownloadIcon from '@mui/icons-material/Download';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import Resume from "../../assets/irshad-resume.pdf";

const HeroSection = () => {
    return (
        <Box
            id="home"
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                px: 4,
                position: "relative",
                overflow: "hidden",
                background:
                    "linear-gradient(to right, #0f172a, #111827, #111827)",
            }}
        >
            {/* PREMIUM ANIMATED MESH BACKGROUND */}

            <Box
                sx={{
                    position: "absolute",
                    inset: 0,
                    overflow: "hidden",
                    zIndex: 0,
                }}
            >
                {/* Animated Gradient Orb 1 */}
                <Box
                    component={motion.div}
                    animate={{
                        x: [0, 80, 0],
                        y: [0, -50, 0],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    sx={{
                        position: "absolute",
                        top: "10%",
                        left: "10%",

                        width: {
                            xs: 220,
                            md: 380,
                        },

                        height: {
                            xs: 220,
                            md: 380,
                        },

                        borderRadius: "50%",

                        background:
                            "radial-gradient(circle, rgba(124,77,255,0.35) 0%, rgba(124,77,255,0) 70%)",

                        filter: "blur(60px)",
                    }}
                />

                {/* Animated Gradient Orb 2 */}
                <Box
                    component={motion.div}
                    animate={{
                        x: [0, -60, 0],
                        y: [0, 50, 0],
                        scale: [1, 1.15, 1],
                    }}
                    transition={{
                        duration: 14,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    sx={{
                        position: "absolute",
                        bottom: "5%",
                        right: "10%",

                        width: {
                            xs: 250,
                            md: 420,
                        },

                        height: {
                            xs: 250,
                            md: 420,
                        },

                        borderRadius: "50%",

                        background:
                            "radial-gradient(circle, rgba(0,229,255,0.28) 0%, rgba(0,229,255,0) 70%)",

                        filter: "blur(70px)",
                    }}
                />

                {/* Glass Gradient Ring */}
                <Box
                    component={motion.div}
                    animate={{
                        rotate: 360,
                    }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    sx={{
                        position: "absolute",

                        top: "50%",
                        left: "50%",

                        transform: "translate(-50%, -50%)",

                        width: {
                            xs: 300,
                            md: 600,
                        },

                        height: {
                            xs: 300,
                            md: 600,
                        },

                        borderRadius: "50%",

                        border:
                            "1px solid rgba(255,255,255,0.06)",

                        background:
                            "conic-gradient(from 90deg, rgba(124,77,255,0.15), rgba(0,229,255,0.08), transparent, rgba(124,77,255,0.15))",

                        filter: "blur(1px)",
                    }}
                />

                {/* Grid Overlay */}
                <Box
                    sx={{
                        position: "absolute",
                        inset: 0,

                        backgroundImage: `
        linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
      `,
                        backgroundSize: "80px 80px",
                        maskImage:
                            "radial-gradient(circle at center, black 30%, transparent 90%)",
                        opacity: 0.5,
                    }}
                />

                {/* Floating Light Particles */}
                {[...Array(20)].map((_, index) => (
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

                            width: Math.random() * 4 + 4,
                            height: Math.random() * 4 + 4,

                            borderRadius: "50%",

                            background:
                                index % 2 === 0
                                    ? "#7c4dff"
                                    : "#00e5ff",

                            boxShadow:
                                index % 2 === 0
                                    ? "0 0 20px #7c4dff"
                                    : "0 0 20px #00e5ff",
                        }}
                    />
                ))}

                {/* Bottom Glow */}
                <Box
                    sx={{
                        position: "absolute",
                        bottom: -200,
                        left: "50%",

                        transform: "translateX(-50%)",

                        width: "80%",
                        height: 300,

                        background:
                            "radial-gradient(circle, rgba(124,77,255,0.18) 0%, transparent 70%)",

                        filter: "blur(80px)",
                    }}
                />
            </Box>

            {/* ---------------- CONTENT ---------------- */}

            <Stack
                direction={{ xs: "column", md: "row" }}
                spacing={8}
                sx={{
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    position: "relative",
                    zIndex: 2,
                }}
            >
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <Typography
                        variant="h2"
                        sx={{
                            fontWeight: 600,
                            fontSize: { xs: "30px", md: "60px" }
                        }}
                    >
                        Hi, I'm Irshad Ansari
                    </Typography>

                    <Typography
                        variant="h5"
                        sx={{
                            color: "#7c4dff",
                            fontWeight: 600,
                            mt: 1,
                            fontSize: { xs: "20px", md: "24px" }
                        }}
                    >
                        <TypeAnimation
                            sequence={[
                                "Full Stack Developer",
                                1500,
                                "MERN Stack Developer",
                                1500,
                                "React Developer",
                                1500,
                                "Frontend Developer",
                                1500,
                            ]}
                            speed={50}
                            repeat={Infinity}
                        />
                    </Typography>

                    <Typography
                        sx={{
                            maxWidth: "600px",
                            color: "text.secondary",
                            mt: 2,
                            letterSpacing: 1,
                        }}
                    >
                        Passionate Full Stack Developer specializing
                        in building scalable, responsive, and
                        user-friendly web applications.
                    </Typography>

                    {/* <Stack
                        direction="row"
                        // spacing={2}
                        sx={{
                            mt: 4,
                            // justifyContent: "center",
                            // flexWrap: "wrap",
                        }}
                    >
                    </Stack> */}
                    <Box sx={{
                        mt: 4, 
                        display: "flex",
                        flexWrap: "wrap",
                        gap:{xs:2, sm:4},
                        justifyContent:"center"
                    }}>
                        {/* DOWNLOAD CV */}
                        <Button
                            component="a"
                            href={Resume}
                            download="Irshad-Ansari-Resume.pdf"
                            variant="contained"
                            size="large"
                            endIcon={<DownloadIcon />}
                            sx={{
                                px: 3.5,
                                py: 1.4,
                                borderRadius: "8px",
                                color: "#fff",
                                textTransform: "capitalize",
                                letterSpacing: 0.5,
                                fontWeight: 600,
                                background:
                                    "linear-gradient(135deg,#7c4dff,#9333ea)",
                                transition: "0.35s ease",
                                "&:hover": {
                                    transform:
                                        "translateY(-4px)",
                                    // boxShadow:
                                    //     "0 18px 40px rgba(124,77,255,0.4)",
                                },
                            }}
                        >
                            Download CV
                        </Button>

                        {/* VIEW PROJECTS */}
                        <Button
                            variant="outlined"
                            size="large"
                            endIcon={<RemoveRedEyeIcon />}
                            onClick={() => {
                                const section =
                                    document.getElementById(
                                        "projects"
                                    );

                                if (section) {
                                    section.scrollIntoView({
                                        behavior: "smooth",
                                        block: "start",
                                    });
                                }
                            }}

                            sx={{
                                px: 3.5,
                                py: 1.4,
                                borderRadius: "8px",
                                color: "#fff",
                                textTransform: "capitalize",
                                letterSpacing: 0.5,
                                fontWeight: 600,
                                border:
                                    "1px solid rgba(255,255,255,0.15)",
                                background:
                                    "rgba(255,255,255,0.03)",
                                backdropFilter: "blur(10px)",
                                transition: "0.35s ease",
                                "&:hover": {
                                    transform:
                                        "translateY(-4px)",
                                    border:
                                        "1px solid rgba(124,77,255,0.4)",
                                    background:
                                        "rgba(124,77,255,0.08)",
                                },
                            }}
                        >
                            View Projects
                        </Button>
                    </Box>

                    <SocialLinks />
                </motion.div>
            </Stack>
        </Box>
    )
}

export default HeroSection