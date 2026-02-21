import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  Box,
  Divider,
  Typography,
  Grid,
} from "@mui/material";
import HomeIcon from "../assets/icons/Home.svg?react";
import InfoIcon from "../assets/icons/CircleHelp.svg?react";
import ListIcon from "../assets/icons/ClipboardList.svg?react";
import GraphIcon from "../assets/icons/Vector.svg?react";
import MessagesIcon from "../assets/icons/MessagesSquare.svg?react";
import CommentIcon from "../assets/icons/MessageSquareMore.svg?react";
import UsersIcon from "../assets/icons/Users.svg?react";
import ContactsIcon from "../assets/icons/Contact.svg?react";
import SettingsIcon from "../assets/icons/Setting.svg?react";
import Logo from "../assets/icons/Logo.svg?react";
import ChevronRightIcon from "../assets/icons/ChevronsRight.svg?react";
import ProfileIcon from "../assets/icons/Profile.svg?react";
import { useLocation, useNavigate } from "react-router-dom";

const drawerWidth = 200;

const makeStyles = (open) => ({
  drawer: {
    width: open ? drawerWidth : 60,
    flexShrink: 0,
    "& .MuiDrawer-paper": {
      width: open ? drawerWidth : 60,
      boxSizing: "border-box",
      transition: "width 0.3s",
      overflow: "visible",
    },
  },
  toggleButton: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    top: 20,
    right: -20,
    width: 24,
    height: 24,
    backgroundColor: "white",
    cursor: "pointer",
    "&:hover": {
      backgroundColor: "#F9FAFB",
    },
  },
  listItem: {
    p: 1,
    borderRadius: 2,
    mb: 1,
    justifyContent: open ? "flex-start" : "center",
  },
  listItemIcon: {
    minWidth: open ? "30px" : "0",
  },
  logoContainer: {
    gap: 1,
    alignItems: "center",
    p: 2,
    wrap: "nowrap",
    width: open ? drawerWidth : 60,
  },
});

export const sidebarItems = [
  { label: "Home", icon: HomeIcon, path: "/" },
  { label: "Lists", icon: ListIcon, path: "/lists" },
  { label: "Graph", icon: GraphIcon, path: "/graph" },
  { label: "Comments", icon: CommentIcon, path: "/comments" },
  { label: "Messages", icon: MessagesIcon, path: "/messages" },
  { label: "Users", icon: UsersIcon, path: "/users" },
  { label: "Contacts", icon: ContactsIcon, path: "/contacts" },
  { label: "Settings", icon: SettingsIcon, path: "/settings" },
  { label: "Info", icon: InfoIcon, path: "/info" },
];

const Sidebar = ({ open, setOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const styles = makeStyles(open);

  const handleToggle = () => {
    setOpen(!open);
  };

  return (
    <Drawer variant="permanent" open={open} sx={styles.drawer}>
      <Grid container sx={styles.logoContainer}>
        <Logo width={28} height={32} />
        {open && <Typography>MyApp</Typography>}
      </Grid>
      <Grid container onClick={handleToggle} sx={styles.toggleButton}>
        <ChevronRightIcon
          width={12}
          height={12}
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.3s",
          }}
        />
      </Grid>

      <Divider />

      <List sx={{ p: "8px 12px" }}>
        {sidebarItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <ListItem
              disablePadding
              key={index}
              onClick={() => navigate(item.path)}
              sx={{
                ...styles.listItem,
                backgroundColor: isActive ? "#F6F2FF" : "transparent",
                "&:hover": {
                  backgroundColor: isActive ? "#F6F2FF" : "#f4f4f4",
                  cursor: "pointer",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  ...styles.listItemIcon,
                  color: isActive ? "white" : "inherit",
                }}
              >
                <Icon
                  width={16}
                  height={16}
                  color={isActive ? "#8925D3" : "#667085"}
                />
              </ListItemIcon>
              {open && (
                <Typography
                  noWrap
                  sx={{
                    color: isActive ? "#8925D3" : "#667085",
                    fontSize: "14px",
                  }}
                >
                  {item.label}
                </Typography>
              )}
            </ListItem>
          );
        })}
      </List>

      <Box flexGrow={1} />

      <Grid container justifyContent={open ? "flex-start" : "center"} p={2}>
        <ProfileIcon width={24} height={24} />
      </Grid>
    </Drawer>
  );
};

export default Sidebar;
