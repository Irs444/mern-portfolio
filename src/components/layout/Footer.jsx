import {
  Box,
  Typography,
  Stack,
  IconButton,
  Container,
} from "@mui/material";

import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import FacebookIcon from "@mui/icons-material/Facebook";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

import EmailIcon from "@mui/icons-material/Email";

const socialLinks = [
    {
        id: 1,
        icon: <GitHubIcon />,
        label: "GitHub",
        link: "https://github.com/Irs444",
    },

    {
        id: 2,
        icon: <LinkedInIcon />,
        label: "LinkedIn",
        link: "https://www.linkedin.com/in/irshad-ansari-7014a5237/",
    },

    {
        id: 3,
        icon: <EmailIcon />,
        label: "Email",
        // link: "mailto:irs786had123@gmail.com",
        link: "https://mail.google.com/mail/?view=cm&fs=1&to=irs786had123@gmail.com",
    },

    {
        id: 4,
        icon: <WhatsAppIcon />,
        label: "WhatsApp",
        link: "https://wa.me/7497940723",
    },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        py: 5,

        position: "relative",

        overflow: "hidden",

        borderTop:
          "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {/* BACKGROUND GLOW */}
      <Box
        sx={{
          position: "absolute",

          top: -80,
          left: "50%",

          transform: "translateX(-50%)",

          width: 280,
          height: 280,

          borderRadius: "50%",

          background:
            "radial-gradient(circle, rgba(124,77,255,0.12) 0%, transparent 70%)",

          filter: "blur(80px)",
        }}
      />

      <Container maxWidth="lg">
        {/* SOCIAL ICONS */}
        <Stack
          direction="row"
          spacing={2}
          sx={{ justifyContent: "center", mb: 2 }}
        >
          {socialLinks.map(
            (item, index) => (
              <IconButton
                key={index}
                component="a"
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background:
                    "rgba(255,255,255,0.04)",
                  border:
                    "1px solid rgba(255,255,255,0.08)",
                  backdropFilter:
                    "blur(12px)",
                  transition: "0.35s ease",
                  "& svg": {
                    fontSize: 24,
                  },
                  "&:hover": {
                    transform:
                      "translateY(-4px)",
                    background:
                      "linear-gradient(135deg,#7c4dff,#00e5ff)",
                    // boxShadow:
                    //   "0 15px 35px rgba(124,77,255,0.35)",
                    color: "#fff",
                  },
                }}
              >
                {item.icon}
              </IconButton>
            )
          )}
        </Stack>

        {/* COPYRIGHT */}
        <Typography
          sx={{
            fontSize: {
              xs: "0.9rem",
              md: "1rem",
            },
            textAlign: "center",
            letterSpacing: 1,
          }}
        >
          © {year} Irshad Ansari. All rights
          reserved.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;