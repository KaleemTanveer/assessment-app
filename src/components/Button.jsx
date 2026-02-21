import { Button as MuiButton } from "@mui/material";

const styles = {
  button: {
    borderRadius: 2,
    border: (theme) => `1px solid ${theme.palette.border.main}`,
    color: "primary",
    fontWeight: 500,
    fontSize: "14px",
    height: "40px",
    textTransform: "none",
    "&:hover": {
      borderColor: (theme) => theme.palette.primary.main,
      backgroundColor: "transparent",
    },
    "&.Mui-focused": {
      borderColor: (theme) => theme.palette.primary.main,
    },
  },
};

const Button = ({
  variant = "contained",
  text = "Button",
  customStyles = {},
  ...props
}) => {
  return (
    <MuiButton
      variant={variant}
      sx={{ ...styles.button, ...customStyles }}
      {...props}
    >
      {text}
    </MuiButton>
  );
};

export default Button;
