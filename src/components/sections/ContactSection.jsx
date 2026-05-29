import { Formik } from 'formik'
import * as Yup from "yup"
import {
  Box,
  Typography,
  Grid,
  TextField,
  Button,
  Paper,
  Stack,
  Container,
} from "@mui/material";

import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

import { motion } from "framer-motion";
import { useSnackbar } from '../../context/SnackBarContext';
import CustomAlert from '../CustomAlert';

const loginStyle = {
  input: {
    borderRadius: "6px",
    // Input container
    "& .MuiFilledInput-root": {
      background: "rgba(255,255,255,0.05)",
      borderRadius: "6px",
      // remove bottom border
      "&:before": {
        borderBottom: "none",
      },
      "&:after": {
        borderBottom: "none",
      },
      "&:hover:not(.Mui-disabled):before": {
        borderBottom: "none",
      },

      // keep same bg on hover & focus
      "&:hover": {
        background: "rgba(255,255,255,0.05)",
      },
      "&.Mui-focused": {
        background: "rgba(255,255,255,0.05)",
      },
    },

    // Input text
    "& .MuiInputBase-input": {
      color: "#fff",
    },

    // Label default
    "& .MuiInputLabel-root": {
      color: "#919EAB",
      fontSize: "16px"
    },
    // Label on focus
    "& .MuiInputLabel-root.Mui-focused": {
      color: "#fff",
    },
  }
}

const ContactSection = () => {
  const { showSnackbar } = useSnackbar();

  //=========== form initial values ============//
  const INITIAL_STATE = {
    name: "",
    email: "",
    subject: "",
    message: ""
  };

  //=========== contact yup validation ==============//
  const contactValidation = Yup.object().shape({
    name: Yup.string().required("Name is required"),
    email: Yup.string()
      .email('Invalid email format') // Custom error message
      .required('Email is required'), // Makes the field mandatory
    subject: Yup.string().required("Subject is required"),
    message: Yup.string().required("Message is required"),
  })

  const onCallSubmit = async (
    values,
    { resetForm }
  ) => {
    try {
      console.log(values);
      showSnackbar(
        "Message sent successfully",
        "success"
      );

      resetForm();
    } catch (error) {
      console.error(error);

      showSnackbar(
        "Something went wrong",
        "error"
      );
    }
  };

  return (
    <Box
      id="contact"
      sx={{
        py: {
          xs: 10,
          md: 14,
        },
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* BACKGROUND GLOW */}
      <Box
        sx={{
          position: "absolute",
          top: "10%",
          left: "-120px",
          width: 320,
          height: 320,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(124,77,255,0.14) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />

      <Container maxWidth="lg">
        {/* HEADING */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 1,
            mb: 2,
          }}
        >
          {/* Small Gradient Line */}
          <Box
            sx={{
              width: 40,
              height: 4,
              // mx: "auto",
              borderRadius: 10,
              background:
                "linear-gradient(135deg, #7c4dff, #00e5ff)",
              boxShadow:
                "0 4px 20px rgba(124,77,255,0.35)",
            }}
          />

          {/* Heading */}
          <Typography
            variant="h3"
            fontWeight={700}
            sx={{
              fontSize: {
                xs: "1.5rem",
                md: "2rem",
              },
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            Contact Me
          </Typography>
        </Box>

        <Typography
          sx={{
            color: "text.secondary",
            textAlign: "center",
            mb: 4,
            letterSpacing: 1
          }}
        >
          Have a project idea or want to
          collaborate? Feel free to reach
          out and let’s build something
          amazing together.
        </Typography>

        {/* MAIN LAYOUT */}
        <motion.div
          initial={{
            opacity: 0,
            x: 40,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          viewport={{ once: true }}
        >
          <Paper
            elevation={0}
            sx={{
              p: {
                xs: 3,
                md: 5,
              },
              borderRadius: "10px",
              background:
                "rgba(255,255,255,0.04)",

              backdropFilter:
                "blur(18px)",

              border:
                "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Formik
              enableReinitialize={true}
              initialValues={INITIAL_STATE}
              validationSchema={contactValidation}
              onSubmit={onCallSubmit}
            >
              {({ handleSubmit, handleChange, values, touched, errors }) => {
                return (
                  <form onSubmit={handleSubmit}>

                    {(errors.name || errors.email || errors.subject || errors.message) &&
                      (touched.name || touched.email || touched.subject || touched.message) && (
                        <CustomAlert
                          type='error'
                          messages={[
                            errors.name,
                            errors.email,
                            errors.subject,
                            errors.message,
                          ].filter(Boolean)}
                          sx={{ mb: 2 }}
                        />
                      )}

                    <Grid
                      container
                      spacing={3}
                    >
                      {/* NAME */}
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label="Name"
                          value={values.name}
                          name="name"
                          onChange={handleChange}
                          variant="filled"
                          size="medium"
                          placeholder="Enter your name"
                          slotProps={{ inputLabel: { shrink: true } }}
                          sx={{ ...loginStyle.input }}
                        />
                      </Grid>

                      {/* EMAIL */}
                      <Grid size={{ xs: 12, sm: 6 }} >
                        <TextField
                          fullWidth
                          label="Email"
                          value={values.email}
                          name="email"
                          onChange={handleChange}
                          variant="filled"
                          size="medium"
                          placeholder="Enter your email"
                          slotProps={{ inputLabel: { shrink: true } }}
                          sx={{ ...loginStyle.input }}
                        />
                      </Grid>

                      {/* SUBJECT */}
                      <Grid size={{ xs: 12 }}>
                        <TextField
                          fullWidth
                          label="Subject"
                          value={values.subject}
                          name="subject"
                          onChange={handleChange}
                          variant="filled"
                          size="medium"
                          placeholder="Enter your subject"
                          slotProps={{ inputLabel: { shrink: true } }}
                          sx={{ ...loginStyle.input }}
                        />
                      </Grid>

                      {/* MESSAGE */}
                      <Grid size={{ xs: 12 }}>
                        <TextField
                          fullWidth
                          multiline
                          rows={6}
                          label="Message"
                          value={values.message}
                          name="message"
                          onChange={handleChange}
                          variant="filled"
                          size="medium"
                          placeholder="Write your message...."
                          slotProps={{ inputLabel: { shrink: true } }}
                          sx={{ ...loginStyle.input }}
                        />
                      </Grid>

                      {/* BUTTON */}
                      <Grid size={{ xs: 12 }} sx={{ textAlign: "center" }}>
                        <Button
                          type="submit"
                          variant="contained"
                          endIcon={
                            <Send size={18} />
                          }
                          sx={{
                            px: 4,
                            py: 1.8,
                            borderRadius: "8px",
                            textTransform: "none",
                            fontWeight: 700,
                            fontSize: "1rem",
                            background:
                              "linear-gradient(135deg,#7c4dff,#9333ea)",
                            // boxShadow:
                            //     "0 15px 40px rgba(124,77,255,0.35)",
                            transition: "0.35s ease",
                            "&:hover": {
                              transform:
                                "translateY(-4px)",
                              // boxShadow:
                              //     "0 20px 50px rgba(124,77,255,0.45)",
                            },
                          }}
                        >
                          Send Message
                        </Button>
                      </Grid>
                    </Grid>
                  </form>
                )
              }}
            </Formik>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
};

export default ContactSection;