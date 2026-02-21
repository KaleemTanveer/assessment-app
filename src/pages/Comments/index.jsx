import Header from "./Header";
import SecondaryHeader from "./SecondaryHeader";
import { Box, Grid, IconButton, Typography } from "@mui/material";
import SideDrawer from "./SideDrawer";
import ExportIcon from "../../assets/icons/Export.svg?react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import FeedbackAccordionGrid from "./FeedbackAccordionGrid";
import Pagination from "../../components/Pagination";
import { useState } from "react";

const styles = {
  container: {
    p: 3,
    borderRadius: "8px",
    bgcolor: (theme) => theme.palette.background.paper,
    justifyContent: "space-between",
    alignItems: "center",
  },
  mainContent: {
    flex: 1,
    overflowY: "auto",
    bgcolor: (theme) => theme.palette.background.default,
    p: 3,
    transition: "all 0.3s ease-in-out",
  },
  drawerContainer: (isDrawerOpen) => ({
    width: isDrawerOpen ? "360px" : "0px",
    height: "100%",
    transition: "width 0.3s ease-in-out",
    overflow: "hidden",
    borderLeft: isDrawerOpen
      ? (theme) => `1px solid ${theme.palette.border.main}`
      : "none",
    bgcolor: (theme) => theme.palette.background.paper,
  }),
};

const Comments = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Header />
      <SecondaryHeader handleOpenDrawer={() => setIsDrawerOpen(true)} />
      <Box sx={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <Box sx={styles.mainContent}>
          <Grid container gap={"12px"} width={"100%"}>
            <Grid item width={"100%"}>
              <Pagination />
            </Grid>
            <Grid item width={"100%"}>
              <Grid container sx={styles.container}>
                <Grid container direction={"column"}>
                  <Grid item>
                    <Typography
                      color="primary"
                      fontWeight={600}
                      fontSize={"18px"}
                    >
                      Word Cloud
                    </Typography>
                  </Grid>
                  <Grid item>
                    <Typography
                      color={(theme) => theme.palette.secondary.main}
                      fontWeight={600}
                      fontSize={"14px"}
                    >
                      The more often a word is mentioned, the bigger and bolder
                      it appears. Commonly used words are not displayed.{" "}
                    </Typography>
                  </Grid>
                </Grid>
                <Grid item>
                  <IconButton>
                    <ExportIcon />
                  </IconButton>
                  <IconButton>
                    <ExpandMoreIcon />
                  </IconButton>
                </Grid>
              </Grid>
            </Grid>

            <FeedbackAccordionGrid />
            <FeedbackAccordionGrid />
          </Grid>
        </Box>

        <Box sx={styles.drawerContainer(isDrawerOpen)}>
          <SideDrawer onClose={() => setIsDrawerOpen(false)} />
        </Box>
      </Box>
    </Box>
  );
};
export default Comments;
