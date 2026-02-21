import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
const makeStyles = (open) => ({
  main: {
    flexGrow: 1,
    transition: "margin 0.3s",
    marginLeft: open ? `${drawerWidth}px` : "60px",
  },
});

const drawerWidth = 200;

const Layout = () => {
  const [open, setOpen] = useState(false);

  const styles = makeStyles(open);

  return (
    <>
      <Sidebar open={open} setOpen={setOpen} />
      <Box sx={styles.main}>
        <Outlet />
      </Box>
    </>
  );
};

export default Layout;
