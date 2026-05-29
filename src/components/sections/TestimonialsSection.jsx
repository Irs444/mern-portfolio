import { Box, Typography, Paper } from '@mui/material'

const TestimonialsSection = () => {
  return (
    <Box py={12} px={4}>
      <Typography variant="h3" textAlign="center" mb={8}>
        Testimonials
      </Typography>

      <Paper sx={{ p: 6, borderRadius: 4, maxWidth: 800, mx: 'auto' }}>
        <Typography variant="h6">
          “Amazing developer with strong MERN stack expertise.”
        </Typography>

        <Typography mt={3} color="text.secondary">
          - Client Name
        </Typography>
      </Paper>
    </Box>
  )
}

export default TestimonialsSection