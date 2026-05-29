import React from "react";
import Alert from "@mui/material/Alert";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

export default function CustomAlert({
    type = "error",        // error | success | warning | info
    messages = [],         // array or string
    onClose,
    sx = {}
}) {
    const isArray = Array.isArray(messages);

    const colorMap = {
        error: "#ff5252",
        success: "#4caf50",
        warning: "#ff9800",
        info: "#2196f3"
    };

    const mainColor = colorMap[type] || "#ff5252";

    return (
        <Alert
            severity={type}
            variant="outlined"
            sx={{
                background: `linear-gradient(135deg, ${mainColor}14, ${mainColor}05)`,
                border: `1px solid ${mainColor}40`,
                color: "#fff",
                borderRadius: "8px",
                backdropFilter: "blur(8px)",
                // boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
                alignItems: "flex-start",
                animation: "fadeSlide 0.3s ease",

                "& .MuiAlert-icon": {
                    color: mainColor,
                    mt: "2px"
                },

                "& .MuiAlert-message": {
                    width: "100%",
                    fontSize: "0.9rem",
                    fontWeight: 500,
                    lineHeight: 1.6,
                    textAlign:"start",
                },

                "@keyframes fadeSlide": {
                    from: { opacity: 0, transform: "translateY(-8px)" },
                    to: { opacity: 1, transform: "translateY(0)" }
                },

                ...sx
            }}
            action={
                onClose && (
                    <IconButton size="small" onClick={onClose} sx={{ color: "#fff" }}>
                        <CloseIcon fontSize="small" />
                    </IconButton>
                )
            }
        >
            {isArray
                ? messages.map((msg, i) => <div key={i}>🔸   {msg}</div>)
                : messages}
        </Alert>
    );
}