import {
  Autocomplete,
  Box,
  Chip,
  InputAdornment,
  Stack,
  TextField,
  Typography,
  alpha,
  darken,
  lighten,
  styled
} from '@mui/material';
import { Icon } from '@iconify/react';
import { filterTools, getToolsByCategory, tools } from '@tools/index';
import { getToolCategoryTitle } from '@utils/string';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { validNamespaces } from '../i18n';
import { useUserTypeFilter } from '../providers/UserTypeFilterProvider';

const GroupHeader = styled('div')(({ theme }) => ({
  position: 'sticky',
  top: '-8px',
  zIndex: 1,
  padding: '7px 12px',
  fontWeight: 800,
  color: theme.palette.primary.main,
  backgroundColor: lighten(theme.palette.primary.light, 0.9),
  ...theme.applyStyles('dark', {
    backgroundColor: darken(theme.palette.primary.main, 0.82)
  })
}));

const GroupItems = styled('ul')({ padding: 0 });

export default function Hero() {
  const { t } = useTranslation(validNamespaces);
  const navigate = useNavigate();
  const { selectedUserTypes } = useUserTypeFilter();
  const [inputValue, setInputValue] = useState('');
  const filteredTools = useMemo(
    () => filterTools(tools, inputValue, selectedUserTypes, t),
    [inputValue, selectedUserTypes, t]
  );
  const categoryCount = getToolsByCategory([], t).length;

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        pt: { xs: 6, md: 9 },
        pb: { xs: 2, md: 3 },
        textAlign: 'center'
      }}
    >
      <Chip
        icon={<Icon icon="solar:magic-stick-3-bold-duotone" />}
        label={t('translation:home.hero.eyebrow')}
        sx={{
          mb: 2.5,
          px: 0.5,
          fontWeight: 800,
          borderRadius: 3,
          color: 'primary.main',
          bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1)
        }}
      />
      <Typography
        component="h1"
        sx={{
          maxWidth: 900,
          mx: 'auto',
          fontSize: { xs: 38, sm: 52, md: 68 },
          lineHeight: 1.08,
          fontWeight: 900,
          letterSpacing: '-0.055em'
        }}
      >
        {t('translation:home.hero.titlePrefix')}
        <Box
          component="span"
          sx={{
            display: 'inline-block',
            ml: { xs: 0.8, sm: 1.2 },
            color: 'transparent',
            background:
              'linear-gradient(105deg, #2563EB 12%, #7C3AED 52%, #EC4899 92%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text'
          }}
        >
          {t('translation:home.hero.titleHighlight')}
        </Box>
      </Typography>
      <Typography
        color="text.secondary"
        sx={{
          maxWidth: 720,
          mx: 'auto',
          mt: 2.2,
          fontSize: { xs: 15, md: 18 },
          lineHeight: 1.8
        }}
      >
        {t('translation:home.hero.description')}
      </Typography>

      <Box
        sx={{
          maxWidth: 760,
          mx: 'auto',
          mt: { xs: 3.5, md: 4.5 },
          p: 0.75,
          borderRadius: 4,
          bgcolor: 'background.paper',
          border: '1px solid',
          borderColor: (theme) => alpha(theme.palette.divider, 0.75),
          boxShadow: (theme) =>
            `0 22px 60px ${alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.12 : 0.13)}`
        }}
      >
        <Autocomplete
          autoHighlight
          options={filteredTools}
          noOptionsText={t('translation:hero.search.noResult')}
          filterOptions={(options) => options}
          groupBy={(option) => option.type}
          inputValue={inputValue}
          getOptionLabel={(option) => t(option.name)}
          renderGroup={(params) => (
            <li key={params.key}>
              <GroupHeader>
                {getToolCategoryTitle(params.group, t)}
              </GroupHeader>
              <GroupItems>{params.children}</GroupItems>
            </li>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              fullWidth
              placeholder={t('translation:home.hero.searchPlaceholder')}
              onChange={(event) => setInputValue(event.target.value)}
              InputProps={{
                ...params.InputProps,
                startAdornment: (
                  <InputAdornment position="start">
                    <Icon icon="solar:magnifer-linear" fontSize={25} />
                  </InputAdornment>
                ),
                sx: {
                  height: { xs: 56, sm: 64 },
                  px: 1.2,
                  fontSize: 17,
                  borderRadius: 3,
                  '& fieldset': { border: 0 }
                }
              }}
            />
          )}
          renderOption={(props, option) => (
            <Box component="li" {...props} key={option.path}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    display: 'grid',
                    placeItems: 'center',
                    borderRadius: 2,
                    color: 'primary.main',
                    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1)
                  }}
                >
                  <Icon icon={option.icon} fontSize={22} />
                </Box>
                <Box>
                  <Typography fontWeight={800}>{t(option.name)}</Typography>
                  <Typography color="text.secondary" fontSize={12.5}>
                    {t(option.shortDescription)}
                  </Typography>
                </Box>
              </Stack>
            </Box>
          )}
          onChange={(_event, tool) => tool && navigate(`/${tool.path}`)}
        />
      </Box>

      <Stack
        direction="row"
        justifyContent="center"
        flexWrap="wrap"
        gap={1.2}
        mt={3}
      >
        <Chip
          icon={<Icon icon="solar:widget-5-bold-duotone" />}
          label={t('translation:home.hero.toolCount', { count: tools.length })}
          variant="outlined"
          sx={{ fontWeight: 700 }}
        />
        <Chip
          icon={<Icon icon="solar:folder-with-files-bold-duotone" />}
          label={t('translation:home.hero.categoryCount', {
            count: categoryCount
          })}
          variant="outlined"
          sx={{ fontWeight: 700 }}
        />
        <Chip
          icon={<Icon icon="solar:shield-check-bold-duotone" />}
          label={t('translation:home.hero.localProcessing')}
          variant="outlined"
          sx={{ fontWeight: 700 }}
        />
      </Stack>
    </Box>
  );
}
