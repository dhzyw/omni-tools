import { Box, Stack, Typography, alpha, useTheme } from '@mui/material';
import Hero from 'components/Hero';
import Categories from './Categories';
import PopularTools from './PopularTools';
import { Helmet } from 'react-helmet';
import { useUserTypeFilter } from 'providers/UserTypeFilterProvider';
import UserTypeFilter from '@components/UserTypeFilter';
import { useTranslation } from 'react-i18next';

export default function Home() {
  const theme = useTheme();
  const { t } = useTranslation('translation');
  const { selectedUserTypes, setSelectedUserTypes } = useUserTypeFilter();

  return (
    <Box
      component="main"
      sx={{
        position: 'relative',
        minHeight: '100vh',
        overflow: 'hidden',
        background: `url(/assets/${
          theme.palette.mode === 'dark'
            ? 'background-dark.png'
            : 'background.svg'
        })`,
        backgroundColor: 'background.default',
        backgroundAttachment: 'fixed'
      }}
    >
      <Helmet title="????? - ?????????????" />
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          width: 460,
          height: 460,
          borderRadius: '50%',
          top: -250,
          left: '8%',
          bgcolor: alpha('#2563EB', theme.palette.mode === 'dark' ? 0.13 : 0.1),
          filter: 'blur(80px)',
          pointerEvents: 'none'
        }}
      />
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          width: 420,
          height: 420,
          borderRadius: '50%',
          top: 160,
          right: '-15%',
          bgcolor: alpha('#EC4899', theme.palette.mode === 'dark' ? 0.1 : 0.08),
          filter: 'blur(90px)',
          pointerEvents: 'none'
        }}
      />

      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: 1440,
          mx: 'auto',
          px: { xs: 2, sm: 3, md: 5, lg: 7 },
          pb: 12
        }}
      >
        <Hero />
        <PopularTools />

        <Stack
          id="all-tools"
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'flex-end' }}
          spacing={2}
          mt={{ xs: 8, md: 10 }}
          mb={2.5}
          sx={{ scrollMarginTop: 24 }}
        >
          <Box>
            <Typography
              component="h2"
              fontSize={{ xs: 27, md: 36 }}
              fontWeight={900}
              letterSpacing="-0.04em"
            >
              {t('home.catalog.title')}
            </Typography>
            <Typography color="text.secondary" mt={0.6}>
              {t('home.catalog.description')}
            </Typography>
          </Box>
          <UserTypeFilter
            selectedUserTypes={selectedUserTypes}
            onUserTypesChange={setSelectedUserTypes}
          />
        </Stack>
        <Categories />
      </Box>
    </Box>
  );
}
