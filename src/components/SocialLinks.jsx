import {
    Stack,
    IconButton,
    Tooltip,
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

const SocialLinks = () => {
    return (
        <Stack
            direction="row"
            spacing={{ xs: 1.5, md: 3 }}
            sx={{
                justifyContent: "center",
                alignItems: "center",
                mt: 4
            }}
        >
            {socialLinks.map((item, index) => (
                // <Tooltip
                //     key={item.id}
                //     title={item.label}
                //     arrow
                // >
                // </Tooltip>

                <IconButton
                    key={index}
                    component="a"
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    sx={{
                        width: 50,
                        height: 50,
                        border:
                            "1px solid rgba(255,255,255,0.1)",
                        backdropFilter: "blur(10px)",
                        background:
                            "rgba(255,255,255,0.05)",
                        transition: "all 0.3s ease",
                        "& svg": {
                            fontSize: 26,
                        },
                        "&:hover": {
                            transform:
                                "translateY(-2px) scale(1.05)",
                            background:
                                "linear-gradient(135deg,#7c4dff,#00e5ff)",
                            boxShadow:
                                "0 10px 25px rgba(124,77,255,0.35)",
                            color: "#fff",
                        },
                    }}
                >
                    {item.icon}
                </IconButton>
            ))}
        </Stack>
    );
};

export default SocialLinks;