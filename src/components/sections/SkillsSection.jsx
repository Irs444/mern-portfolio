// import {
//   Box,
//   Typography,
//   Grid,
//   Paper,
//   Stack,
//   Chip,
//   Container,
// } from "@mui/material";

// import { motion } from "framer-motion";

// import {
//   Code2,
//   Palette,
//   Database,
//   Wrench,
// } from "lucide-react";

// const skillCategories = [
//   {
//     title: "Frontend",
//     icon: <Code2 size={28} />,
//     skills: [
//       "React.js",
//       "Next.js",
//       "JavaScript",
//       "TypeScript",
//       "Redux Toolkit",
//       "React Router",
//       "Formik",
//       "Yup",
//     ],
//   },

//   {
//     title: "UI & Styling",
//     icon: <Palette size={28} />,
//     skills: [
//       "Material UI",
//       "Tailwind CSS",
//       "SCSS",
//       "CSS3",
//       "Responsive Design",
//       "Framer Motion",
//       "Glassmorphism",
//       "Figma",
//     ],
//   },

//   {
//     title: "Backend",
//     icon: <Database size={28} />,
//     skills: [
//       "Node.js",
//       "Express.js",
//       "MongoDB",
//       "MySQL",
//       "REST APIs",
//       "JWT Auth",
//       "Mongoose",
//       "Socket.io",
//     ],
//   },

//   {
//     title: "Tools & Integration",
//     icon: <Wrench size={28} />,
//     skills: [
//       "Git",
//       "GitHub",
//       "Docker",
//       "Firebase",
//       "Cloudinary",
//       "Postman",
//       "Vercel",
//       "Render",
//     ],
//   },
// ];

// const SkillsSection = () => {
//   return (
//     <Box
//       id="skills"
//       sx={{
//         py: { xs: 10, md: 14 },
//         position: "relative",
//         overflow: "hidden",
//       }}
//     >
//       {/* Background Glow */}
//       <Box
//         sx={{
//           position: "absolute",
//           top: "20%",
//           right: "-100px",

//           width: 350,
//           height: 350,

//           borderRadius: "50%",

//           background:
//             "radial-gradient(circle, rgba(124,77,255,0.12) 0%, transparent 70%)",

//           filter: "blur(80px)",

//           zIndex: 0,
//         }}
//       />

//       <Container maxWidth="lg">
//         {/* Heading */}
//         <motion.div
//           initial={{
//             opacity: 0,
//             y: 40,
//           }}
//           whileInView={{
//             opacity: 1,
//             y: 0,
//           }}
//           transition={{
//             duration: 0.6,
//           }}
//           viewport={{ once: true }}
//         >
//           <Box
//             sx={{
//               textAlign: "center",
//               mb: 8,
//             }}
//           >
//             {/* Top Line */}
//             <Box
//               sx={{
//                 width: 80,
//                 height: 4,

//                 mx: "auto",
//                 mb: 2,

//                 borderRadius: 10,

//                 background:
//                   "linear-gradient(135deg, #7c4dff, #00e5ff)",

//                 boxShadow:
//                   "0 4px 20px rgba(124,77,255,0.35)",
//               }}
//             />

//             <Typography
//               variant="h3"
//               fontWeight={700}
//               sx={{
//                 fontSize: {
//                   xs: "2.2rem",
//                   md: "3rem",
//                 },
//               }}
//             >
//               Skills
//             </Typography>

//             <Typography
//               color="text.secondary"
//               mt={2}
//               maxWidth="700px"
//               mx="auto"
//             >
//               Technologies and tools I use to
//               create scalable, responsive, and
//               modern web applications.
//             </Typography>
//           </Box>
//         </motion.div>

//         {/* Skill Cards */}
//         <Grid container spacing={4}>
//           {skillCategories.map(
//             (category, index) => (
//               <Grid
//                 size={{ xs: 12, md: 6 }}
//                 key={category.title}
//               >
//                 <motion.div
//                   initial={{
//                     opacity: 0,
//                     y: 50,
//                   }}
//                   whileInView={{
//                     opacity: 1,
//                     y: 0,
//                   }}
//                   transition={{
//                     duration: 0.5,
//                     delay: index * 0.2,
//                   }}
//                   viewport={{ once: true }}
//                 >
//                   <Paper
//                     elevation={0}
//                     sx={{
//                       position: "relative",

//                       height: "100%",

//                       overflow: "hidden",

//                       borderRadius: "30px",

//                       p: {
//                         xs: 3,
//                         md: 4,
//                       },

//                       background:
//                         "rgba(255,255,255,0.04)",

//                       backdropFilter: "blur(22px)",

//                       border:
//                         "1px solid rgba(255,255,255,0.08)",

//                       transition: "0.4s ease",

//                       "&:hover": {
//                         transform: "translateY(-10px)",

//                         border:
//                           "1px solid rgba(124,77,255,0.18)",

//                         boxShadow:
//                           "0 25px 60px rgba(0,0,0,0.35)",
//                       },
//                     }}
//                   >
//                     {/* TOP GRADIENT BAR */}
//                     <Box
//                       sx={{
//                         position: "absolute",
//                         top: 0,
//                         left: 0,

//                         width: "100%",
//                         height: 5,

//                         background:
//                           "linear-gradient(135deg,#7c4dff,#00e5ff)",
//                       }}
//                     />

//                     {/* FLOATING BACKGROUND GLOW */}
//                     <Box
//                       sx={{
//                         position: "absolute",

//                         top: -60,
//                         right: -60,

//                         width: 180,
//                         height: 180,

//                         borderRadius: "50%",

//                         background:
//                           "radial-gradient(circle, rgba(124,77,255,0.18) 0%, transparent 70%)",

//                         filter: "blur(45px)",
//                       }}
//                     />

//                     {/* HEADER */}
//                     <Stack
//                       direction="row"
//                       justifyContent="space-between"
//                       alignItems="flex-start"
//                       spacing={2}
//                       sx={{
//                         position: "relative",
//                         zIndex: 2,
//                       }}
//                     >
//                       {/* LEFT */}
//                       <Box>
//                         {/* MINI LABEL */}
//                         <Typography
//                           sx={{
//                             fontSize: "0.8rem",

//                             color: "#7c4dff",

//                             fontWeight: 700,

//                             textTransform: "uppercase",

//                             letterSpacing: 1.5,

//                             mb: 1,
//                           }}
//                         >
//                           Expertise
//                         </Typography>

//                         {/* TITLE */}
//                         <Typography
//                           variant="h4"
//                           fontWeight={700}
//                           sx={{
//                             fontSize: {
//                               xs: "1.5rem",
//                               md: "2rem",
//                             },

//                             lineHeight: 1.2,
//                           }}
//                         >
//                           {category.title}
//                         </Typography>
//                       </Box>

//                       {/* ICON */}
//                       <Box
//                         sx={{
//                           minWidth: {
//                             xs: 58,
//                             md: 68,
//                           },

//                           height: {
//                             xs: 58,
//                             md: 68,
//                           },

//                           borderRadius: "22px",

//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",

//                           background:
//                             "linear-gradient(135deg,#7c4dff,#00e5ff)",

//                           color: "#fff",

//                           boxShadow:
//                             "0 15px 35px rgba(124,77,255,0.35)",
//                         }}
//                       >
//                         {category.icon}
//                       </Box>
//                     </Stack>

//                     {/* DESCRIPTION */}
//                     <Typography
//                       color="text.secondary"
//                       mt={3}
//                       sx={{
//                         lineHeight: 1.9,

//                         fontSize: {
//                           xs: "0.95rem",
//                           md: "1rem",
//                         },
//                       }}
//                     >
//                       Building scalable and modern{" "}
//                       {category.title.toLowerCase()} solutions
//                       with clean architecture, performance,
//                       and user experience in mind.
//                     </Typography>

//                     {/* SKILLS COUNT */}
//                     <Box
//                       sx={{
//                         mt: 4,

//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "space-between",

//                         pb: 2,

//                         borderBottom:
//                           "1px solid rgba(255,255,255,0.08)",
//                       }}
//                     >
//                       <Typography
//                         color="text.secondary"
//                         fontSize="0.95rem"
//                       >
//                         Technologies
//                       </Typography>

//                       <Typography
//                         fontWeight={700}
//                         sx={{
//                           fontSize: "1.1rem",

//                           color: "#7c4dff",
//                         }}
//                       >
//                         {category.skills.length}
//                       </Typography>
//                     </Box>

//                     {/* SKILLS LIST */}
//                     <Stack
//                       spacing={2}
//                       mt={3}
//                     >
//                       {category.skills.map((skill, index) => (
//                         <Box
//                           key={skill}
//                           sx={{
//                             display: "flex",
//                             alignItems: "center",
//                             justifyContent: "space-between",

//                             py: 1.5,
//                             px: 2,

//                             borderRadius: "16px",

//                             background:
//                               "rgba(255,255,255,0.03)",

//                             border:
//                               "1px solid rgba(255,255,255,0.06)",

//                             transition: "0.3s",

//                             "&:hover": {
//                               background:
//                                 "rgba(124,77,255,0.08)",

//                               border:
//                                 "1px solid rgba(124,77,255,0.18)",

//                               transform:
//                                 "translateX(6px)",
//                             },
//                           }}
//                         >
//                           {/* LEFT */}
//                           <Stack
//                             direction="row"
//                             spacing={1.5}
//                             alignItems="center"
//                           >
//                             {/* DOT */}
//                             <Box
//                               sx={{
//                                 width: 10,
//                                 height: 10,

//                                 borderRadius: "50%",

//                                 background:
//                                   "linear-gradient(135deg,#7c4dff,#00e5ff)",

//                                 boxShadow:
//                                   "0 0 12px rgba(124,77,255,0.5)",
//                               }}
//                             />

//                             <Typography
//                               fontWeight={500}
//                             >
//                               {skill}
//                             </Typography>
//                           </Stack>

//                           {/* NUMBER */}
//                           <Typography
//                             sx={{
//                               color: "text.secondary",

//                               fontSize: "0.85rem",

//                               fontWeight: 600,
//                             }}
//                           >
//                             0{index + 1}
//                           </Typography>
//                         </Box>
//                       ))}
//                     </Stack>
//                   </Paper>
//                 </motion.div>
//               </Grid>
//             )
//           )}
//         </Grid>
//       </Container>
//     </Box>
//   );
// };

// export default SkillsSection;


import {
  Box,
  Typography,
  Grid,
  Paper,
  Stack,
  Container,
} from "@mui/material";

import { motion } from "framer-motion";

/* ---------------- SKILLS ---------------- */

const skills = [
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },

  {
    name: "Next.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },

  {
    name: "HTML",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },

  {
    name: "CSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },

  {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },

  {
    name: "Express.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },

  {
    name: "MongoDB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },

  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },

  {
    name: "GitHub",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },

  {
    name: "Material UI",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg",
  },

  {
    name: "Bootstrap",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  },

  {
    name: "React Router",
    icon: "https://reactrouter.com/favicon-light.png",
  },
];

/* ---------------- COMPONENT ---------------- */

const SkillsSection = () => {
  return (
    <Box
      id="skills"
      sx={{
        py: { xs: 5, md: 10 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Glow */}
      <Box
        sx={{
          position: "absolute",
          top: "10%",
          left: "-100px",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(124,77,255,0.12) 0%, transparent 70%)",
          filter: "blur(80px)",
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
            Skills
          </Typography>
        </Box>

        <Typography
          sx={{
            color: "text.secondary",
            textAlign: "center",
            mb: 4,
            letterSpacing:1
          }}
        >
          Technologies and tools I use to
          build scalable and modern web
          applications.
        </Typography>

        {/* SKILLS GRID */}
        <Grid container spacing={3}>
          {skills.map((skill, index) => (
            <Grid
              key={index}
              size={{ xs: 6, sm: 4, md: 3 }}
            >
              <motion.div
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                }}
                viewport={{ once: true }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: {
                      xs: 2.5,
                      md: 3,
                    },
                    height: "100%",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                    gap: 2,
                    background:
                      "rgba(255,255,255,0.04)",
                    backdropFilter:
                      "blur(16px)",
                    border:
                      "1px solid rgba(255,255,255,0.08)",
                    transition: "0.35s ease",
                    position: "relative",
                    overflow: "hidden",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(135deg, rgba(124,77,255,0.08), rgba(0,229,255,0.05))",
                      opacity: 0,
                      transition: "0.35s",
                    },
                    "&:hover": {
                      transform:
                        "translateY(-5px)",
                      border:
                        "1px solid rgba(124,77,255,0.18)",
                      boxShadow:
                        "0 18px 40px rgba(0,0,0,0.35)",
                      "&::before": {
                        opacity: 1,
                      },
                      "& img": {
                        transform:
                          "scale(1.12) rotate(-4deg)",
                      },
                    },
                  }}
                >
                  {/* ICON */}
                  <Box
                    component="img"
                    src={skill.icon}
                    alt={skill.name}
                    sx={{
                      width: {
                        xs: 50,
                        md: 60,
                      },

                      height: {
                        xs: 50,
                        md: 60,
                      },
                      objectFit: "contain",
                      transition: "0.35s ease",
                      position: "relative",
                      zIndex: 2,
                    }}
                  />

                  {/* NAME */}
                  <Typography
                    fontWeight={600}
                    textAlign="center"
                    sx={{
                      fontSize: {
                        xs: "0.95rem",
                        md: "1rem",
                      },
                      color: "#ffff",
                      letterSpacing: 1,
                      position: "relative",
                      zIndex: 2,
                    }}
                  >
                    {skill.name}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default SkillsSection;