import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent
} from '@mui/material'

const BlogSection = () => {
  return (
    <Box py={12} px={4}>
      <Typography variant="h3" textAlign="center" mb={8}>
        Blogs
      </Typography>

      <Grid container spacing={4}>
        {[1,2,3].map(item => (
          <Grid item xs={12} md={4} key={item}>
            <Card>
              <CardContent>
                <Typography variant="h5">
                  Blog Title
                </Typography>

                <Typography mt={2} color="text.secondary">
                  Blog description goes here.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}

export default BlogSection