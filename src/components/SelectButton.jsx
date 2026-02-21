import { useState } from "react";
import { Menu, MenuItem } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Button from "./Button";

const SelectButton = ({
  label,
  options,
  value,
  onChange,
  customStyles,
  showValue = true,
  startIcon,
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  return (
    <>
      <Button
        variant="outlined"
        onClick={(e) => setAnchorEl(e.currentTarget)}
        endIcon={<ExpandMoreIcon />}
        text={showValue ? `${label}: ${value}` : label}
        startIcon={startIcon}
        customStyles={customStyles}
      />

      <Menu anchorEl={anchorEl} open={open} onClose={() => setAnchorEl(null)}>
        {options.map((item) => (
          <MenuItem
            key={item}
            onClick={() => {
              onChange(item);
              setAnchorEl(null);
            }}
          >
            {item}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default SelectButton;
