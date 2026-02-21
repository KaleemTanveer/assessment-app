import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    typography: {
        fontFamily: 'DS Indigo'
    },
    palette: {
        primary: {
            main: '#182230',
            accent: '#8925D3',
        },
        secondary: {
            main: '#667085',
        },
        background: {
            default: '#fbfbfc',
            paper: '#ffffff',
            subtle: '#f9fafb',
        },
        border: {
            main: '#D0D5DD',
            light: '#EAECF0',
        },
        success: {
            main: '#067647',
            light: '#ABEFC6',
            shimmer: '#ECFDF3',
        },
        info: {
            main: '#175CD3',
            light: '#B2DDFF',
            shimmer: '#EFF8FF',
        },
        grey: {
            50: '#F9FAFB',
            100: '#F2F4F7',
            200: '#EAECF0',
            300: '#D0D5DD',
        }
    },
});

export default theme;