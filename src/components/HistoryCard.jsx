import {
  Card,
  CardContent,
  Typography,
  Grid,
  IconButton,
  Divider,
} from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CalendarIcon from "../assets/icons/Calendar.svg?react";
import LockIcon from "../assets/icons/Lock.svg?react";
import UsersIcon from "../assets/icons/Users.svg?react";

const styles = {
  card: {
    borderRadius: 3,
    cursor: "pointer",
    "&:hover": {
      boxShadow: 3,
    },
  },
  lockIcon: {
    fontSize: 16,
  },
  tag: {
    bgcolor: (theme) => theme.palette.grey[100],
    px: 1,
    py: 0.5,
    borderRadius: 1,
    width: "fit-content",
    fontSize: "12px",
    color: (theme) => theme.palette.secondary.main,
  },
  divider: {
    height: "16px",
    borderColor: (theme) => theme.palette.border.light,
  },
};

const HistoryCard = ({
  title,
  subtitle,
  participants,
  isPrivate,
  tags = [],
  onClick,
}) => {
  return (
    <Card onClick={onClick} sx={styles.card}>
      <CardContent>
        <Grid
          container
          justifyContent="space-between"
          alignItems="center"
          wrap="nowrap"
        >
          <Grid item xs>
            <Grid container direction="column" spacing={0.5}>
              <Grid item>
                <Typography fontWeight={600} fontSize="16px">
                  {title}
                </Typography>
              </Grid>

              {(subtitle || isPrivate) && (
                <Grid item>
                  <Grid container spacing={1} alignItems="center">
                    {subtitle && (
                      <Grid item>
                        <Grid container gap={1} alignItems="center">
                          <CalendarIcon />
                          <Typography
                            color={(theme) => theme.palette.secondary.main}
                            fontSize={"12px"}
                          >
                            {subtitle}
                          </Typography>
                        </Grid>
                      </Grid>
                    )}
                    {subtitle && isPrivate && (
                      <Grid item>
                        <Divider
                          orientation="vertical"
                          flexItem
                          sx={styles.divider}
                        />
                      </Grid>
                    )}
                    {isPrivate && (
                      <Grid item>
                        <Grid container gap={1} alignItems="center">
                          <LockIcon sx={styles.lockIcon} />
                          <Typography
                            color={(theme) => theme.palette.secondary.main}
                            fontSize={"12px"}
                          >
                            private
                          </Typography>
                        </Grid>
                      </Grid>
                    )}
                  </Grid>
                </Grid>
              )}

              {participants && (
                <Grid container alignItems="center">
                  <UsersIcon />
                  <Grid item>
                    <Typography
                      fontSize={"12px"}
                      color={(theme) => theme.palette.secondary.main}
                    >
                      {participants}
                    </Typography>
                  </Grid>
                </Grid>
              )}

              {tags.length > 0 && (
                <Grid item>
                  <Grid container spacing={1} alignItems="center">
                    {tags.map((tag, index) => (
                      <Grid item key={index}>
                        <Typography sx={styles.tag}>{tag}</Typography>
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
              )}
            </Grid>
          </Grid>

          <Grid item>
            <IconButton size="small">
              <ChevronRightIcon />
            </IconButton>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default HistoryCard;
