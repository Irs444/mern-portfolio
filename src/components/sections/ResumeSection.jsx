import { Box, Typography, Button } from '@mui/material'

const ResumeSection = () => {
    return (
        <Box py={12} px={4} textAlign="center">
            <Typography variant="h3" mb={4}>
                Resume
            </Typography>

            <Typography color="text.secondary">
                Download my professional resume.
            </Typography>

            <Button variant="contained" sx={{ mt: 4 }}>
                Download Resume
            </Button>
        </Box>
    )
}

export default ResumeSection