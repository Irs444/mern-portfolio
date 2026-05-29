import {
  Fab,
  Zoom,
} from "@mui/material";

import {
  ArrowUp,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

const ScrollTop = () => {
  const [show, setShow] =
    useState(false);

  /* SHOW BUTTON AFTER SCROLL */

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 400);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  /* SCROLL TO TOP */

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <Zoom in={show}>
      <Fab
        onClick={handleScrollTop}
        aria-label="scroll to top"
        sx={{
          position: "fixed",
          bottom: {
            xs: 20,
            md: 30,
          },
          right: {
            xs: 20,
            md: 30,
          },
          width: 62,
          height: 62,
          zIndex: 1200,
          background:
            "linear-gradient(135deg, #7c4dff, #00e5ff)",
          color: "#fff",
          border:
            "1px solid rgba(255,255,255,0.15)",
          // backdropFilter:
          //   "blur(14px)",
          // boxShadow:
          //   `
          //   0 15px 35px rgba(124,77,255,0.35),
          //   0 0 25px rgba(0,229,255,0.15)
          // `,

          transition: "0.35s ease",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.22), transparent)",
            opacity: 0.8,
          },

          "&:hover": {
            transform:
              "translateY(-6px) scale(1.08)",
            // boxShadow:
            //   `
            //   0 22px 45px rgba(124,77,255,0.45),
            //   0 0 40px rgba(0,229,255,0.22)
            // `,
            // background:
            //   "linear-gradient(135deg,#8b5cf6,#06b6d4)",
          },

          "& svg": {
            position: "relative",
            zIndex: 2,
            width: 26,
            height: 26,
          },
        }}
      >
        <ArrowUp strokeWidth={2.5} />
      </Fab>
    </Zoom>
  );
};

export default ScrollTop;