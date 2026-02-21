import { Grid, IconButton, Typography } from "@mui/material";
import { useState } from "react";
import BackButtonIcon from "../assets/icons/BackButton.svg?react";
import NextButtonIcon from "../assets/icons/ForwardButton.svg?react";

const Pagination = ({ totalItems = 45, pageSize = 10 }) => {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(totalItems / pageSize);
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);

  const handlePrev = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNext = () => {
    if (page < totalPages) setPage(page + 1);
  };

  return (
    <Grid
      container
      width="100%"
      justifyContent="space-between"
      alignItems="center"
    >
      {/* Left Text */}
      <Typography color="primary" fontWeight={500} fontSize="14px">
        {start}-{end} of {totalItems}
      </Typography>

      {/* Buttons */}
      <Grid container gap={1} width="auto">
        <IconButton sx={{ p: 0 }} onClick={handlePrev} disabled={page === 1}>
          <BackButtonIcon />
        </IconButton>

        <IconButton
          sx={{ p: 0 }}
          onClick={handleNext}
          disabled={page === totalPages}
        >
          <NextButtonIcon />
        </IconButton>
      </Grid>
    </Grid>
  );
};

export default Pagination;
