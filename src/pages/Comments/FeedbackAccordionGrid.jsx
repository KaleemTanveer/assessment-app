import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Chip,
  Grid,
  Box,
  Divider,
  IconButton,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CalendarIcon from "../../assets/icons/Calendar.svg?react";
import NotePadIcon from "../../assets/icons/NotePad.svg?react";
import MorevertIcon from "../../assets/icons/Morevert.svg?react";
import UserGrayIcon from "../../assets/icons/UserGray.svg?react";
import PlusIcon from "../../assets/icons/Plus.svg?react";
import ForwardIcon from "../../assets/icons/Forward.svg?react";
import NoteIcon from "../../assets/icons/AddNote.svg?react";
import ReplyIcon from "../../assets/icons/Reply.svg?react";
import ProfileIcon from "../../assets/icons/Profile.svg?react";
import Button from "../../components/Button";
import SelectButton from "../../components/SelectButton";
import { useState } from "react";

const styles = {
  accordion: {
    borderRadius: 2,
    boxShadow: (theme) => `0px 4px 15.3px 0px ${theme.palette.grey[200]}`,
    "&:before": { display: "none" },
  },
  summaryContent: {
    "& .MuiAccordionSummary-content.Mui-expanded": {
      margin: "16px 0",
    },
  },
  chipParent: {
    borderRadius: "10px",
    borderColor: (theme) => theme.palette.info.light,
    color: (theme) => theme.palette.info.main,
    backgroundColor: (theme) => theme.palette.info.shimmer,
  },
  statusDot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    backgroundColor: (theme) => theme.palette.primary.accent,
  },
  chipPromoter: {
    borderRadius: "10px",
    borderColor: (theme) => theme.palette.success.light,
    color: (theme) => theme.palette.success.main,
    backgroundColor: (theme) => theme.palette.success.shimmer,
  },
  detailsContainer: {
    p: 0,
  },
  feedbackRow: {
    spacing: 1,
    alignItems: "center",
    borderTop: (theme) => `1px solid ${theme.palette.border.main}`,
    borderBottom: (theme) => `1px solid ${theme.palette.border.main}`,
    p: 2,
  },
  actionsRow: {
    container: true,
    spacing: 1,
    justifyContent: "space-between",
    width: "100%",
  },
  actionButton: {
    border: "none",
    height: "32px",
  },
  verticalDivider: {
    height: "20px",
  },
  bottomActions: {
    p: 2,
    gap: 1,
    width: "100%",
    justifyContent: "space-between",
  },
  replyButton: {
    backgroundColor: (theme) => theme.palette.primary.accent,
    height: "32px",
    "&:hover": {
      backgroundColor: (theme) => theme.palette.primary.accent,
    },
  },
  generalButton: {
    height: "32px",
  },
};

const FeedbackAccordionGrid = () => {
  const [sort, setSort] = useState("Newest");
  return (
    <Accordion defaultExpanded sx={styles.accordion}>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        sx={styles.summaryContent}
      >
        <Grid container spacing={1} direction="column">
          <Grid container alignItems="center" spacing={1}>
            <Grid item>
              <Chip
                label="Parent"
                size="small"
                variant="outlined"
                sx={styles.chipParent}
              />
            </Grid>

            <Grid item>
              <Typography fontWeight={600} fontSize={"18px"}>
                Cortland Armor
              </Typography>
            </Grid>

            <Grid item>
              <Box sx={styles.statusDot} />
            </Grid>
          </Grid>
          <Grid container spacing={1}>
            <Grid container gap={"4px"} alignItems="center">
              <CalendarIcon />
              <Typography
                fontSize={"14px"}
                color={(theme) => theme.palette.secondary.main}
                fontWeight={500}
              >
                Tue, Oct 13, 2025
              </Typography>
            </Grid>
            <Divider orientation="vertical" color="#EAECF0" />
            <Grid container gap={"4px"} alignItems="center">
              <NotePadIcon />
              <Typography
                fontSize={"14px"}
                color={(theme) => theme.palette.secondary.main}
                fontWeight={500}
              >
                View survey
              </Typography>
            </Grid>
            <Divider orientation="vertical" color="#EAECF0" />
            <Chip
              label="Promoter"
              size="small"
              variant="outlined"
              sx={styles.chipPromoter}
            />
          </Grid>
        </Grid>
      </AccordionSummary>

      <AccordionDetails sx={styles.detailsContainer}>
        <Grid container {...styles.feedbackRow}>
          <Grid item xs={12}>
            <Typography fontWeight={500} fontSize={"14px"}>
              Please briefly describe why you provided that score:{" "}
            </Typography>
          </Grid>
          <Grid item>
            <Box sx={styles.statusDot} />
          </Grid>

          <Grid item xs={12}>
            <Typography
              color={(theme) => theme.palette.secondary.main}
              fontSize={"14px"}
              fontWeight={500}
            >
              There is a constant pulse of teaching and modeling a Biblical
              worldview in every aspect of CVCS. Our kiddos are learning about
              Jesus in every subject they learn. What an incredibly important
              thread which weaves through all interactions at school.
            </Typography>
          </Grid>

          <Grid item width={"100%"}>
            <Grid container {...styles.actionsRow}>
              <IconButton sx={{ p: 0 }}>
                <MorevertIcon />
              </IconButton>
              <Grid container gap={1} alignItems="center">
                <Button
                  variant="text"
                  size="small"
                  startIcon={<UserGrayIcon />}
                  text=" Assign comment"
                  customStyles={styles.actionButton}
                />

                <Divider
                  orientation="vertical"
                  color={(theme) => theme.palette.border.light}
                  sx={styles.verticalDivider}
                />
                <Button
                  variant="text"
                  size="small"
                  startIcon={<PlusIcon />}
                  text="Add tag"
                  customStyles={styles.actionButton}
                />
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        <Grid container sx={styles.bottomActions}>
          <Grid container gap={1}>
            <Grid item>
              <Button
                variant="contained"
                size="small"
                startIcon={<ReplyIcon />}
                text="Reply all"
                customStyles={styles.replyButton}
              />
            </Grid>
            <Grid item>
              <Button
                variant="outlined"
                size="small"
                startIcon={<ForwardIcon />}
                text="Forward all"
                customStyles={styles.generalButton}
              />
            </Grid>
            <Grid item>
              <Button
                variant="outlined"
                size="small"
                startIcon={<NoteIcon />}
                text="Add note"
                customStyles={styles.generalButton}
              />
            </Grid>
          </Grid>
          <Grid container>
            <SelectButton
              label="Assign all comments"
              options={[]}
              value={sort}
              onChange={setSort}
              showValue={false}
              startIcon={
                <ProfileIcon style={{ width: "20px", height: "20px" }} />
              }
              customStyles={styles.generalButton}
            />
          </Grid>
        </Grid>
      </AccordionDetails>
    </Accordion>
  );
};

export default FeedbackAccordionGrid;
