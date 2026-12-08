import { Link as RouterLink, NavLink as RouterNavLink } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box, Badge } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

function Header({ cartCount = 0 }) {
  const navBtn = (isActive) => ({
    color: 'inherit',
    textTransform: 'none',
    px: 1.5,
    py: 0.75,
    borderRadius: 1,
    backgroundColor: isActive ? 'rgba(255,255,255,0.25)' : 'transparent',
    '&:hover': { backgroundColor: 'rgba(255,255,255,0.15)' },
  });

  return (
    <AppBar position="static">
      <Toolbar sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{ color: 'inherit', textDecoration: 'none', fontWeight: 700 }}
        >
          React Shop
        </Typography>

        <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', flexGrow: 1 }}>
          <RouterNavLink to="/" end>
            {({ isActive }) => <Button sx={navBtn(isActive)}>Главная</Button>}
          </RouterNavLink>
          <RouterNavLink to="/catalog">
            {({ isActive }) => <Button sx={navBtn(isActive)}>Каталог</Button>}
          </RouterNavLink>
          <RouterNavLink to="/order">
            {({ isActive }) => <Button sx={navBtn(isActive)}>Заявка</Button>}
          </RouterNavLink>
        </Box>

        <Button
          color="inherit"
          component={RouterLink}
          to="/cart"
          startIcon={
            <Badge badgeContent={cartCount} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          }
        >
          Корзина
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
