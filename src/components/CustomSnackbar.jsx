import { Snackbar, Alert, Slide, IconButton } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import ErrorOutlineOutlinedIcon from '@mui/icons-material/ErrorOutlineOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'

const SlideTransition = (props) => {
    return <Slide {...props} direction="down" />
}

const colorMap = {
    error: "#ff5252",
    success: "#4caf50",
    warning: "#ff9800",
    info: "#2196f3"
};


const CustomSnackbar = ({ snackbar, onClose }) => {
    const {
        open,
        message,
        severity,
        duration = 3000,
        position = { vertical: 'top', horizontal: 'right' },
    } = snackbar

    const mainColor = colorMap[severity] || "#4caf50";

    return (
        <Snackbar
            open={open}
            autoHideDuration={duration}
            onClose={onClose}
            anchorOrigin={position}
            TransitionComponent={SlideTransition}
        >
            <Alert
                severity={severity}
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
                        textAlign: "start",
                    },

                    "@keyframes fadeSlide": {
                        from: { opacity: 0, transform: "translateY(-8px)" },
                        to: { opacity: 1, transform: "translateY(0)" }
                    },
                }}
                iconMapping={{
                    success: <CheckCircleOutlineOutlinedIcon fontSize="inherit" />,
                    error: <ErrorOutlineOutlinedIcon fontSize="inherit" />,
                    warning: <WarningAmberOutlinedIcon fontSize="inherit" />,
                    info: <InfoOutlinedIcon fontSize="inherit" />,
                }}
                action={
                    <IconButton size="small" color="inherit" onClick={onClose}>
                        <CloseIcon fontSize="small" />
                    </IconButton>
                }
            >
                {message}
            </Alert>
        </Snackbar>
    )
}

export default CustomSnackbar