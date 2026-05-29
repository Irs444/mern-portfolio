import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  useTheme,
  useMediaQuery,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Drawer,
  Stack,
} from "@mui/material";

import {
  Moon,
  Sun,
  Menu,
  X,
} from "lucide-react";

import { useColorMode } from "../../context/ThemeContext";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navItems = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Contact",
];

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const { mode, toggleColorMode } = useColorMode();
  const [active, setActive] = useState("Home");
  const [openDrawer, setOpenDrawer] = useState(false);

  const handleScroll = (section) => {
    setActive(section);

    const element = document.getElementById(
      section.toLowerCase()
    );

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setOpenDrawer(false);
  };

  useEffect(() => {
    const sections = navItems.map((item) =>
      document.getElementById(
        item.toLowerCase()
      )
    );

    const handleActiveSection = () => {
      const scrollY =
        window.scrollY + 120;

      sections.forEach((section) => {
        if (!section) return;

        const sectionTop =
          section.offsetTop;

        const sectionHeight =
          section.offsetHeight;

        if (
          scrollY >= sectionTop &&
          scrollY <
          sectionTop +
          sectionHeight
        ) {
          setActive(
            section.id.charAt(0)
              .toUpperCase() +
            section.id.slice(1)
          );
        }
      });
    };

    window.addEventListener(
      "scroll",
      handleActiveSection
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleActiveSection
      );
  }, []);

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backdropFilter: "blur(20px)",
          background:
            mode === "dark"
              ? "rgba(15,23,42,0.75)"
              : "rgba(255,255,255,0.7)",
        }}
      >
        <Toolbar
          sx={{
            justifyContent: "space-around",
            px: {
              xs: 2,
              md: 6,
            },
            py: 1,
          }}
        >
          {/* Logo */}
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              background:
                "linear-gradient(135deg,#7c4dff,#00e5ff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor:
                "transparent",
            }}
          >
            IA
          </Typography>

          {/* Desktop Menu */}
          {!isMobile && (
            <List
              sx={{
                display: "flex",
                alignItems: "center",
              }}
            >
              {navItems.map((item) => {
                const isActive =
                  active === item;

                return (
                  <ListItem
                    key={item}
                    disablePadding
                  >
                    <ListItemButton
                      disableRipple
                      onClick={() => handleScroll(item)}
                      sx={{
                        position: "relative",
                        borderRadius: 3,
                        px: 2,
                        py: 1,
                        transition: "0.3s",
                        "&:hover": {
                          background:
                            "transparent",
                        },
                        "&::before": {
                          content: '""',
                          position:
                            "absolute",
                          left: 10,
                          top: "50%",
                          transform:
                            "translateY(-50%)",
                          width: 6,
                          height: 6,
                          borderRadius:
                            "50%",
                          background:
                            "#7c4dff",
                          opacity: isActive
                            ? 1
                            : 0,
                          transition:
                            "0.3s",
                        },
                        "&:hover::before":
                        {
                          opacity: 1,
                        },
                      }}
                    >
                      <ListItemText
                        secondary={item}
                        sx={{
                          pl: 1,
                          transition:
                            "0.3s",
                          "& .MuiTypography-root":
                          {
                            fontWeight: 500,
                            letterSpacing: 1,
                            color: isActive
                              ? "#7c4dff"
                              : "#ffffffb3",
                            transition:
                              "0.3s",
                          },
                          "&:hover .MuiTypography-root":
                            { color: "#7c4dff", },
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                );
              })}
            </List>
          )}

          {/* Right Side */}
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
          >

            {/* Mobile Menu Button */}
            {isMobile && (
              <IconButton
                onClick={() =>
                  setOpenDrawer(true)
                }
                sx={{
                  border:
                    "1px solid rgba(255,255,255,0.1)",

                  backdropFilter:
                    "blur(10px)",
                }}
              >
                <Menu size={22} />
              </IconButton>
            )}
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={openDrawer}
        onClose={() =>
          setOpenDrawer(false)
        }
        transitionDuration={{
          enter: 450,
          exit: 350,
        }}
        ModalProps={{
          keepMounted: true,
        }}
      >
        <Box
          sx={{
            height: "100%",
            width: 300,
            background: "#111827"
          }}
        >
          {/* HEADER */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent:
                "space-between",
              px: {
                xs: 2.5,
                sm: 3,
              },
              py: 2.5,
              borderBottom:
                mode === "dark"
                  ? "1px solid rgba(255,255,255,0.06)"
                  : "1px solid rgba(0,0,0,0.06)",
            }}
          >
            {/* LOGO */}
            <Typography
              variant="h5"
              fontWeight={700}
              sx={{
                background:
                  "linear-gradient(135deg,#7c4dff,#00e5ff)",
                WebkitBackgroundClip:
                  "text",
                WebkitTextFillColor:
                  "transparent",
              }}
            >
              IA
            </Typography>

            {/* CLOSE */}
            <IconButton
              onClick={() =>
                setOpenDrawer(false)
              }
              sx={{
                width: 42,
                height: 42,
                borderRadius: "8px",
                background:
                  mode === "dark"
                    ? "rgba(255,255,255,0.04)"
                    : "rgba(0,0,0,0.04)",
                border:
                  mode === "dark"
                    ? "1px solid rgba(255,255,255,0.06)"
                    : "1px solid rgba(0,0,0,0.06)",

                transition: "0.3s ease",
                "&:hover": {
                  background:
                    "rgba(124,77,255,0.12)",
                  transform:
                    "rotate(90deg)",
                },
              }}
            >
              <X size={20} />
            </IconButton>
          </Box>

          {/* NAVIGATION */}
          <List
            sx={{
              px: 2,
              py: 3,
            }}
          >
            {navItems.map(
              (item, index) => {
                const isActive =
                  active === item;

                return (
                  <motion.div
                    key={item}
                    initial={{
                      opacity: 0,
                      x: -25,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      duration: 0.35,
                      delay:
                        index * 0.06,
                    }}
                  >
                    <ListItem
                      disablePadding
                      sx={{ mb: 1.2, }}
                    >
                      <ListItemButton
                        onClick={() => handleScroll(item)}
                        sx={{
                          borderRadius: "10px",
                          // py: 1.7,
                          px: 2,
                          transition:
                            "0.35s ease",
                          background:
                            isActive
                              // ? "rgba(124,77,255,0.14)"
                              ? "rgba(255,255,255,0.05)"
                              : "transparent",

                          border: isActive
                            // ? "1px solid rgba(124,77,255,0.18)"
                            ? "rgba(255,255,255,0.05)"
                            : "1px solid transparent",

                          "&:hover": {
                            background:
                              mode ===
                                "dark"
                                ? "rgba(124,77,255,0.08)"
                                : "rgba(124,77,255,0.06)",

                            transform:
                              "translateX(6px)",
                          },
                        }}
                      >
                        {/* DOT */}
                        <Box
                          sx={{
                            width: 9,
                            height: 9,
                            borderRadius:
                              "50%",
                            background: "#7c4dff",
                            mr: 2,
                            boxShadow:
                              "0 0 12px rgba(124,77,255,0.45)",
                            opacity: isActive
                              ? 1
                              : 0,
                            transition:
                              "0.35s ease",
                          }}
                        />

                        {/* TEXT */}
                        <ListItemText
                          primary={item}
                          sx={{
                            "& .MuiTypography-root":
                            {
                              fontWeight: isActive
                                ? 700
                                : 500,

                              fontSize:
                                "1rem",

                              color:
                                isActive
                                  ? "#7c4dff"
                                  : "inherit",

                              transition:
                                "0.35s ease",
                            },
                          }}
                        />
                      </ListItemButton>
                    </ListItem>
                  </motion.div>
                );
              }
            )}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;