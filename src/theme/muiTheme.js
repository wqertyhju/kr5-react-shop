import { createTheme } from '@mui/material/styles';

const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#0057b8', dark: '#003f86' },
    secondary: { main: '#168a2f' },
    error: { main: '#b00020' },
    background: { default: '#ffffff', paper: '#ffffff' },
    text: { primary: '#222222', secondary: '#666666' },
  },
  typography: {
    fontFamily: 'Arial, sans-serif',
    h1: { fontSize: '2rem', fontWeight: 700 },
    h2: { fontSize: '1.5rem', fontWeight: 700 },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { textTransform: 'none' } },
    },
  },
});

export default muiTheme;
