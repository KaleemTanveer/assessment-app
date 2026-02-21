import { Grid, Typography } from "@mui/material";
import Select from "../../components/Select";
import Button from "../../components/Button";
import ExportIcon from "../../assets/icons/Export.svg?react";

const styles = {
  container: {
    p: "16px 24px",
    width: "100%",
    gap: 1,
    borderBottom: (theme) => `1px solid ${theme.palette.border.main}`,
  },
};

const Header = () => {
  return (
    <Grid container sx={styles.container}>
      <Grid flex={1}>
        <Typography color="primary " fontWeight={600} fontSize={20}>
          Comments
        </Typography>
      </Grid>
      <Grid>
        <Select label="All Pulse Surveys" />
      </Grid>
      <Grid>
        <Button
          variant="outlined"
          text="Generate PDF"
          startIcon={<ExportIcon />}
        />
      </Grid>
    </Grid>
  );
};

export default Header;
