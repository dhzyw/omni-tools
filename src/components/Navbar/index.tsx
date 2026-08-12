import React, { ReactNode, useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Link, useNavigate } from 'react-router-dom';
import {
  Drawer,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Stack,
  Select,
  MenuItem,
  FormControl,
  Typography,
  Tooltip
} from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { Icon } from '@iconify/react';
import { Mode } from 'components/App';
import { useTranslation } from 'react-i18next';

interface NavbarProps {
  mode: Mode;
  onChangeMode: () => void;
}
const languages = [
  { code: 'en', label: 'English' },
  { code: 'de', label: 'Deutsch' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'pt', label: 'Português' },
  { code: 'ja', label: '日本語' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'nl', label: 'Nederlands' },
  { code: 'ru', label: 'Русский' },
  { code: 'zh', label: '中文' }
];

const Navbar: React.FC<NavbarProps> = ({
  mode,
  onChangeMode: onChangeMode
}) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const toggleDrawer = (open: boolean) => () => {
    setDrawerOpen(open);
  };

  const handleLanguageChange = (event: any) => {
    const newLanguage = event.target.value;
    i18n.changeLanguage(newLanguage);
    localStorage.setItem('lang', newLanguage);
  };

  const navItems: {
    label: string;
    path: string;
    external?: boolean;
  }[] = [
    { label: '首页', path: '/' },
    {
      label: '封面生成器',
      path: 'https://cover.dhzyw.com/',
      external: true
    }
  ];

  const handleNavItemClick = (path: string, external?: boolean) => {
    setDrawerOpen(false);
    if (external) {
      window.open(path, '_blank', 'noopener,noreferrer');
      return;
    }
    navigate(path);
  };

  const languageSelector = (
    <FormControl key="language" size="small" sx={{ minWidth: 120 }}>
      <Select
        value={i18n.language}
        onChange={handleLanguageChange}
        displayEmpty
        sx={{
          color: 'inherit',
          '& .MuiSelect-icon': {
            color: 'inherit'
          },
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'transparent'
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'transparent'
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: 'transparent'
          }
        }}
      >
        {languages.map((lang) => (
          <MenuItem key={lang.code} value={lang.code}>
            {lang.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );

  const buttons: ReactNode[] = [
    languageSelector,
    <Tooltip key="resource-site" title="大海资源网">
      <IconButton
        component="a"
        href="https://www.bczj.online/"
        target="_blank"
        rel="noopener noreferrer"
        color="inherit"
        aria-label="访问大海资源网"
      >
        <Box
          component="img"
          src="/favicon-96x96.png"
          alt=""
          sx={{
            width: 29,
            height: 29,
            display: 'block',
            borderRadius: '7px'
          }}
        />
      </IconButton>
    </Tooltip>,
    <Tooltip key={mode} title="切换显示模式">
      <IconButton
        onClick={onChangeMode}
        color="inherit"
        aria-label="切换显示模式"
      >
        <Icon
          fontSize={29}
          icon={
            mode === 'dark'
              ? 'ic:round-dark-mode'
              : mode === 'light'
                ? 'ic:round-light-mode'
                : 'ic:round-contrast'
          }
        />
      </IconButton>
    </Tooltip>,
    <Tooltip key="github" title="GitHub 源代码">
      <IconButton
        component="a"
        href="https://github.com/dhzyw/omni-tools"
        target="_blank"
        rel="noopener noreferrer"
        color="inherit"
        aria-label="GitHub 源代码"
      >
        <Icon fontSize={29} icon="mdi:github" />
      </IconButton>
    </Tooltip>
  ];
  const drawerList = (
    <List>
      {navItems.map((navItem) => (
        <ListItemButton
          key={navItem.path}
          onClick={() =>
            handleNavItemClick(navItem.path, navItem.external)
          }
        >
          <ListItemText primary={navItem.label} />
        </ListItemButton>
      ))}
      <ListItemButton
        component="a"
        href="https://www.bczj.online/"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => setDrawerOpen(false)}
      >
        <ListItemText primary="大海资源网" />
      </ListItemButton>
      {[buttons[0], ...buttons.slice(2)].map((button, index) => (
        <ListItem key={index}>{button}</ListItem>
      ))}
    </List>
  );

  return (
    <AppBar
      position="static"
      sx={{
        background: 'transparent',
        boxShadow: 'none',
        color: 'text.primary',
        pt: 2
      }}
    >
      <Toolbar
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
          mx: { md: '50px', lg: '150px' }
        }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Icon
                icon="material-symbols:water"
                fontSize={isMobile ? 34 : 42}
                color={theme.palette.primary.main}
              />
              <Typography
                component="span"
                variant={isMobile ? 'h6' : 'h5'}
                sx={{ fontWeight: 800, whiteSpace: 'nowrap' }}
              >
                大海工具箱
              </Typography>
            </Stack>
          </Link>
          <Typography
            component="span"
            variant="caption"
            sx={{
              color: 'text.secondary',
              fontWeight: 600,
              whiteSpace: 'nowrap'
            }}
          >
            v{__APP_VERSION__} (
            <a
              href={`https://github.com/dhzyw/omni-tools/tree/${__COMMIT_HASH__}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit' }}
            >
              {__COMMIT_HASH__}
            </a>
            )
          </Typography>
        </Stack>
        {isMobile ? (
          <>
            <IconButton
              color="inherit"
              aria-label="打开导航菜单"
              onClick={toggleDrawer(true)}
              sx={{
                '&:hover': {
                  backgroundColor: theme.palette.primary.main
                }
              }}
            >
              <MenuIcon />
            </IconButton>
            <Drawer
              anchor="right"
              open={drawerOpen}
              onClose={toggleDrawer(false)}
            >
              {drawerList}
            </Drawer>
          </>
        ) : (
          <Stack direction={'row'} spacing={3} alignItems={'center'}>
            {navItems.map((item) => (
              <Button
                key={item.label}
                color="inherit"
                onClick={() => handleNavItemClick(item.path, item.external)}
                sx={{
                  '&:hover': {
                    color: theme.palette.primary.main,
                    transition: 'color 0.3s ease',
                    backgroundColor: 'white'
                  }
                }}
              >
                {item.label}
              </Button>
            ))}
            {buttons}
          </Stack>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
