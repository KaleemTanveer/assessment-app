import React, { useState } from "react";
import { Grid, Tabs, Tab, Divider, Checkbox, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

import HistoryCard from "../../components/HistoryCard";
import DiagonalArrowIcon from "../../assets/icons/DiagonalArrow.svg?react";
import CrossIcon from "../../assets/icons/Cross.svg?react";
import Button from "../../components/Button";

const styles = {
  container: {
    width: "360px",
    height: "100%",
    bgcolor: (theme) => theme.palette.background.subtle,
    flexShrink: 0,
    wrap: "nowrap",
  },
  headerRow: {
    px: 2,
    pt: 2,
  },
  tabs: {
    minHeight: "40px",
    "& .MuiTab-root": {
      minHeight: "40px",
      fontSize: "18px",
      padding: "0 16px",
      color: (theme) => theme.palette.secondary.main,
      textTransform: "none",
      fontWeight: 600,
      "&.Mui-selected": {
        color: (theme) => theme.palette.primary.accent,
        fontWeight: 600,
      },
    },
    "& .MuiTabs-indicator": {
      backgroundColor: (theme) => theme.palette.primary.accent,
      height: "3px",
      borderRadius: "3px 3px 0 0",
    },
  },
  divider: {
    mb: 2,
  },
  actionsRow: {
    pb: 2,
  },
  historyListContainer: {
    px: 2,
    pb: 2,
    overflowY: "auto",
    width: "100%",
  },
};

const SideDrawer = ({ onClose }) => {
  const [tab, setTab] = useState(1);

  const historyData = [
    {
      title: "Improvement Plan",
      subtitle: "1 minute ago",
      isPrivate: true,
      tags: ["Time period: Last 30 days"],
    },
    {
      title: "AI summary 13.08.25",
      subtitle: "Tue, 13 Oct, 2025",
      participants: "3 participants",
      tags: ["Time period: Tue, 13 Oct, 2025", "Assign: Ben Miller"],
    },
  ];

  return (
    <Grid container direction="column" sx={styles.container}>
      <Grid
        container
        item
        alignItems="center"
        wrap="nowrap"
        width={"100%"}
        sx={styles.headerRow}
      >
        <Grid item flex={1}>
          <Tabs value={tab} onChange={(e, v) => setTab(v)} sx={styles.tabs}>
            <Tab label="AI summary" />
            <Tab label="History (2)" />
          </Tabs>
        </Grid>
        <Grid item>
          <Grid container wrap="nowrap">
            <IconButton size="small">
              <DiagonalArrowIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" onClick={onClose}>
              <CrossIcon fontSize="small" />
            </IconButton>
          </Grid>
        </Grid>
      </Grid>

      <Grid item width="100%">
        <Divider sx={styles.divider} />
      </Grid>

      <Grid container alignItems="center" item sx={styles.actionsRow}>
        <Grid item>
          <Checkbox size="small" sx={{ p: 0, pl: 2 }} />
        </Grid>
        <Grid item>
          <Button
            variant="text"
            startIcon={<DeleteIcon />}
            size="small"
            color="inherit"
            text="Delete"
            customStyles={{
              border: "none",
            }}
          />
        </Grid>
      </Grid>

      <Grid item sx={styles.historyListContainer}>
        <Grid container spacing={2} alignItems="center">
          {historyData.map((item, index) => (
            <>
              <Grid item size={1} key={index}>
                <Checkbox size="small" sx={{ p: 0 }} />
              </Grid>
              <Grid item size={11} key={index}>
                <HistoryCard {...item} />
              </Grid>
            </>
          ))}
        </Grid>
      </Grid>
    </Grid>
  );
};

export default SideDrawer;
