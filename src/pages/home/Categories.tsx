import {
  Box,
  Card,
  Chip,
  Grid,
  Stack,
  Typography,
  alpha
} from '@mui/material';
import { Icon } from '@iconify/react';
import { getToolsByCategory } from '@tools/index';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useUserTypeFilter } from '../../providers/UserTypeFilterProvider';
import { validNamespaces } from '../../i18n';

const categoryAccents = [
  '#2563EB',
  '#7C3AED',
  '#DB2777',
  '#EA580C',
  '#059669',
  '#0891B2',
  '#4F46E5',
  '#C026D3',
  '#D97706',
  '#0284C7',
  '#65A30D',
  '#DC2626',
  '#0D9488',
  '#9333EA'
];

export default function Categories() {
  const { selectedUserTypes } = useUserTypeFilter();
  const { t } = useTranslation(validNamespaces);
  const navigate = useNavigate();
  const categories = getToolsByCategory(selectedUserTypes, t);

  const scrollToCategory = (categoryType: string) => {
    document
      .getElementById(`category-${categoryType}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <Box component="section" aria-label={t('translation:home.catalog.title')}>
      <Box
        sx={{
          position: 'sticky',
          top: 10,
          zIndex: 10,
          mb: 4,
          mx: { xs: -1, sm: 0 },
          px: { xs: 1, sm: 1.5 },
          py: 1.25,
          display: 'flex',
          gap: 1,
          overflowX: 'auto',
          borderRadius: 3,
          bgcolor: (theme) => alpha(theme.palette.background.paper, 0.86),
          border: '1px solid',
          borderColor: (theme) => alpha(theme.palette.divider, 0.75),
          backdropFilter: 'blur(18px)',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' }
        }}
      >
        {categories.map((category, index) => (
          <Chip
            key={category.type}
            icon={
              <Icon
                icon={category.icon}
                color={categoryAccents[index % categoryAccents.length]}
              />
            }
            label={`${category.title} · ${category.tools.length}`}
            onClick={() => scrollToCategory(category.type)}
            sx={{
              flexShrink: 0,
              fontWeight: 750,
              borderRadius: 2.2,
              bgcolor: (theme) =>
                alpha(categoryAccents[index % categoryAccents.length], 0.08),
              '&:hover': {
                bgcolor: alpha(
                  categoryAccents[index % categoryAccents.length],
                  0.16
                )
              }
            }}
          />
        ))}
      </Box>

      <Stack spacing={{ xs: 6, md: 8 }}>
        {categories.map((category, categoryIndex) => {
          const accent = categoryAccents[categoryIndex % categoryAccents.length];

          return (
            <Box
              id={`category-${category.type}`}
              key={category.type}
              sx={{ scrollMarginTop: 86 }}
            >
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent="space-between"
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                spacing={1.5}
                mb={2.2}
              >
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      flexShrink: 0,
                      display: 'grid',
                      placeItems: 'center',
                      borderRadius: 3,
                      color: accent,
                      bgcolor: alpha(accent, 0.12)
                    }}
                  >
                    <Icon icon={category.icon} fontSize={28} />
                  </Box>
                  <Box>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Typography
                        component="h3"
                        fontSize={{ xs: 22, md: 27 }}
                        fontWeight={850}
                        letterSpacing="-0.025em"
                      >
                        {category.title}
                      </Typography>
                      <Typography color="text.secondary" fontWeight={700}>
                        {category.tools.length}
                      </Typography>
                    </Stack>
                    <Typography
                      color="text.secondary"
                      fontSize={13.5}
                      sx={{ display: { xs: 'none', md: 'block' } }}
                    >
                      {category.description}
                    </Typography>
                  </Box>
                </Stack>
                <Chip
                  clickable
                  onClick={() => navigate(`/categories/${category.type}`)}
                  label={t('translation:home.catalog.openCategory')}
                  icon={<Icon icon="solar:arrow-right-linear" />}
                  sx={{ fontWeight: 700 }}
                />
              </Stack>

              <Grid container spacing={1.5}>
                {category.tools.map((tool) => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={tool.path}>
                    <Card
                      className="catalog-tool-card"
                      onClick={() => navigate(`/${tool.path}`)}
                      sx={{
                        height: '100%',
                        minHeight: 145,
                        p: 2,
                        cursor: 'pointer',
                        borderRadius: 3.25,
                        border: '1px solid',
                        borderColor: (theme) =>
                          alpha(theme.palette.divider, 0.72),
                        bgcolor: 'background.paper',
                        boxShadow: 'none',
                        transition:
                          'transform .25s ease, border-color .25s ease, box-shadow .25s ease',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          borderColor: alpha(accent, 0.6),
                          boxShadow: `0 16px 36px ${alpha(accent, 0.12)}`,
                          '& .tool-arrow': {
                            transform: 'translateX(3px)',
                            color: accent
                          },
                          '& .tool-icon': { transform: 'scale(1.08) rotate(-3deg)' }
                        }
                      }}
                    >
                      <Stack height="100%" justifyContent="space-between" spacing={2}>
                        <Stack direction="row" justifyContent="space-between">
                          <Box
                            className="tool-icon"
                            sx={{
                              width: 43,
                              height: 43,
                              display: 'grid',
                              placeItems: 'center',
                              borderRadius: 2.5,
                              color: accent,
                              bgcolor: alpha(accent, 0.1),
                              transition: 'transform .25s ease'
                            }}
                          >
                            <Icon icon={tool.icon} fontSize={24} />
                          </Box>
                          <Icon
                            className="tool-arrow"
                            icon="solar:arrow-right-up-linear"
                            fontSize={21}
                            style={{ transition: 'all .25s ease' }}
                          />
                        </Stack>
                        <Box>
                          <Typography fontWeight={800} fontSize={16} noWrap>
                            {t(tool.name)}
                          </Typography>
                          <Typography
                            color="text.secondary"
                            fontSize={12.5}
                            lineHeight={1.55}
                            mt={0.45}
                            sx={{
                              display: '-webkit-box',
                              WebkitBoxOrient: 'vertical',
                              WebkitLineClamp: 2,
                              overflow: 'hidden'
                            }}
                          >
                            {t(tool.shortDescription)}
                          </Typography>
                        </Box>
                      </Stack>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          );
        })}
      </Stack>
    </Box>
  );
}
