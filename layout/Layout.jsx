import { AppBar, Toolbar, Button, Container, Box } from '@mui/material';
import { NavLink, Outlet } from 'react-router';


const navButtonSx = {
  color: 'inherit',
  '&.active': {
    fontWeight: 'bold',
    textDecoration: 'underline',
  },
};


export default function Layout() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static">
        <Toolbar sx={{ gap: 2 }}>
          <Button component={NavLink} to="/" end sx={navButtonSx}>
            בית
          </Button>
          <Button component={NavLink} to="/sites" sx={navButtonSx}>
            אתרים
          </Button>
        </Toolbar>
      </AppBar>


      <Container sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
}