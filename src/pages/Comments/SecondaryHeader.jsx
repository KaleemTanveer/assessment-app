import React, { useState } from "react";
import { Grid } from "@mui/material";
import Search from "../../components/Search";
import ChevronsDownUpIcon from "../../assets/icons/ChevronsDownUp.svg?react";
import DoubleCheckIcon from "../../assets/icons/CheckCheck.svg?react";
import FilterIcon from "../../assets/icons/Filter.svg?react";
import WandSparkliesIcon from "../../assets/icons/WandSparkles.svg?react";

import Button from "../../components/Button";
import SelectButton from "../../components/SelectButton";

const styles = {
  container: {
    p: "16px 24px",
    width: "100%",
    gap: 1,
    justifyContent: "space-between",
    borderBottom: (theme) => `1px solid ${theme.palette.border.main}`,
  },
};

const SecondaryHeader = ({ handleOpenDrawer }) => {
  const [sort, setSort] = useState("Newest");
  return (
    <Grid container sx={styles.container} wrap="nowrap">
      <Grid container gap={1}>
        <Grid>
          <Search />
        </Grid>
        <Grid>
          <SelectButton
            label="Sort by"
            options={["Newest", "Oldest", "Popular"]}
            value={sort}
            onChange={setSort}
          />
        </Grid>
        <Grid>
          <Button
            text="Collapse All"
            variant="outlined"
            startIcon={<ChevronsDownUpIcon />}
          />
        </Grid>
        <Grid>
          <Button
            text="Mark all Read"
            variant="outlined"
            startIcon={<DoubleCheckIcon />}
          />
        </Grid>
      </Grid>
      <Grid container gap={1}>
        <Grid>
          <Button text="Filter" variant="outlined" startIcon={<FilterIcon />} />
        </Grid>
        <Grid>
          <Button
            text="AL summary (2)"
            variant="outlined"
            startIcon={<WandSparkliesIcon />}
            onClick={handleOpenDrawer}
          />
        </Grid>
      </Grid>
    </Grid>
  );
};

export default SecondaryHeader;
