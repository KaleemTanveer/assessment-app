import {
  FormControl,
  InputLabel,
  OutlinedInput,
  Select as MuiSelect,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const styles = {
  formControl: {
    borderRadius: 2,
  },
  select: {
    borderRadius: 2,

    "& .MuiOutlinedInput-input": {
      padding: "8px 14px",
      fontSize: "14px",
    },
    "& .MuiOutlinedInput-notchedOutline": {
      border: (theme) => `1px solid ${theme.palette.border.main}`,
    },

    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "primary",
      border: (theme) => `1px solid ${theme.palette.border.main}`,
    },

    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      border: (theme) => `1px solid ${theme.palette.primary.main}`,
    },
    "& .MuiInputLabel-root": {
      top: "-4px",
    },

    "& .MuiInputLabel-shrink": {
      transform: "translate(14px, -6px) scale(0.75)",
    },
  },
};

const Select = ({
  options = [],
  label = "Select",
  value,
  width = 300,
  onChange,
}) => {
  return (
    <FormControl size="small" sx={{ ...styles.formControl, width: width }}>
      <InputLabel id="demo-multiple-checkbox-label">{label}</InputLabel>
      <MuiSelect
        labelId="demo-multiple-checkbox-label"
        id="demo-multiple-checkbox"
        value={value}
        onChange={onChange}
        input={<OutlinedInput label={label} />}
        renderValue={(selected) => selected.join(", ")}
        IconComponent={ExpandMoreIcon}
        sx={styles.select}
      ></MuiSelect>
    </FormControl>
  );
};

export default Select;
