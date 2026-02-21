import { InputAdornment, TextField } from "@mui/material";
import SearchIcon from "../assets/icons/Search.svg?react";

const styles = {
  search: {
    height: "36px",
    "& .MuiOutlinedInput-root": {
      borderRadius: "8px",

      "& fieldset": {
        borderColor: (theme) => theme.palette.border.main,
      },

      "&:hover fieldset": {
        borderColor: "primary",
      },

      "&.Mui-focused fieldset": {
        border: (theme) => `1px solid ${theme.palette.primary.main}`,
      },
    },
  },
};

const Search = ({ customStyles = {} }) => {
  return (
    <TextField
      size="small"
      placeholder="Search..."
      variant="outlined"
      fullWidth
      sx={{ ...styles.search, ...customStyles }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
      }}
    />
  );
};

export default Search;
