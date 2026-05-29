import {
  Box,
  Typography,
  Grid,
  Paper
} from '@mui/material'

import {
  Code,
  Server,
  Database,
  Layout
} from 'lucide-react'

const services = [
  {
    title: 'Frontend Development',
    icon: <Layout />
  },
  {
    title: 'Backend Development',
    icon: <Server />
  },
  {
    title: 'Database Design',
    icon: <Database />
  },
  {
    title: 'API Development',
    icon: <Code />
  }
]

const ServicesSection = () => {
  return (
    <Box id="services" py={12} px={4}>
      <Typography variant="h3" textAlign="center" mb={8}>
        Services
      </Typography>

      <Grid container spacing={4}>
        {services.map(service => (
          <Grid item xs={12} md={3} key={service.title}>
            <Paper
              sx={{
                p: 4,
                borderRadius: 4,
                textAlign: 'center'
              }}
            >
              {service.icon}

              <Typography mt={2} variant="h6">
                {service.title}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}

export default ServicesSection