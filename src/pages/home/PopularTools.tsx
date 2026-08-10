import { Box, Card, Chip, Stack, Typography, alpha } from '@mui/material';
import { Icon } from '@iconify/react';
import { tools } from '@tools/index';
import { DefinedTool } from '@tools/defineTool';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { getToolVisits } from '@utils/toolVisits';
import { validNamespaces } from '../../i18n';

const DEFAULT_POPULAR_PATHS = [
  'image-generic/remove-background',
  'image-generic/compress',
  'pdf/merge-pdf',
  'image-generic/editor',
  'string/password-generator',
  'json/prettify',
  'image-generic/qr-code',
  'pdf/compress-pdf'
];

const getPopularTools = (): DefinedTool[] => {
  const visits = getToolVisits();
  const fallbackRank = new Map(
    DEFAULT_POPULAR_PATHS.map((path, index) => [path, index])
  );

  return [...tools]
    .sort((a, b) => {
      const visitDifference = (visits[b.path] ?? 0) - (visits[a.path] ?? 0);
      if (visitDifference !== 0) return visitDifference;

      return (
        (fallbackRank.get(a.path) ?? Number.MAX_SAFE_INTEGER) -
        (fallbackRank.get(b.path) ?? Number.MAX_SAFE_INTEGER)
      );
    })
    .slice(0, 8);
};

const accentColors = [
  '#6C5CE7',
  '#0EA5E9',
  '#F97316',
  '#10B981',
  '#EC4899',
  '#8B5CF6',
  '#14B8A6',
  '#F59E0B'
];

export default function PopularTools() {
  const { t } = useTranslation(validNamespaces);
  const navigate = useNavigate();
  const popularTools = getPopularTools();
  const visits = getToolVisits();

  return (
    <Box component="section" aria-labelledby="popular-tools-title" mt={7}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'flex-end' }}
        spacing={1.5}
        mb={2.5}
      >
        <Box>
          <Stack direction="row" spacing={1.2} alignItems="center">
            <Box className="live-dot" />
            <Typography
              id="popular-tools-title"
              component="h2"
              fontSize={{ xs: 25, md: 31 }}
              fontWeight={800}
              letterSpacing="-0.03em"
            >
              {t('translation:home.popular.title')}
            </Typography>
          </Stack>
          <Typography color="text.secondary" mt={0.5}>
            {t('translation:home.popular.description')}
          </Typography>
        </Box>
        <Chip
          icon={<Icon icon="solar:chart-2-bold-duotone" />}
          label={t('translation:home.popular.dynamicLabel')}
          size="small"
          sx={{ fontWeight: 700, borderRadius: 2 }}
        />
      </Stack>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'none',
            sm: 'repeat(2, minmax(0, 1fr))',
            md: 'repeat(4, minmax(0, 1fr))'
          },
          gridAutoFlow: { xs: 'column', sm: 'row' },
          gridAutoColumns: { xs: '82%', sm: 'auto' },
          gap: 1.5,
          mx: { xs: -2, sm: 0 },
          px: { xs: 2, sm: 0 },
          pb: { xs: 1.5, sm: 0 },
          overflowX: { xs: 'auto', sm: 'visible' },
          scrollSnapType: { xs: 'x mandatory', sm: 'none' },
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' }
        }}
      >
        {popularTools.map((tool, index) => {
          const accent = accentColors[index];
          const visitCount = visits[tool.path] ?? 0;

          return (
            <Card
              key={tool.path}
                className="popular-tool-card"
                onClick={() => navigate(`/${tool.path}`)}
                sx={{
                  '--tool-accent': accent,
                  position: 'relative',
                  height: '100%',
                  minHeight: 150,
                  p: 2.25,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  borderRadius: 4,
                  border: '1px solid',
                  borderColor: (theme) => alpha(theme.palette.divider, 0.7),
                  background: (theme) =>
                    `linear-gradient(145deg, ${alpha(accent, theme.palette.mode === 'dark' ? 0.18 : 0.1)}, ${alpha(theme.palette.background.paper, 0.94)} 58%)`,
                  boxShadow: (theme) =>
                    `0 12px 35px ${alpha(accent, theme.palette.mode === 'dark' ? 0.08 : 0.1)}`,
                  animationDelay: `${index * 70}ms`,
                  scrollSnapAlign: 'start',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    width: 90,
                    height: 90,
                    borderRadius: '50%',
                    right: -28,
                    bottom: -35,
                    background: alpha(accent, 0.12),
                    filter: 'blur(2px)',
                    transition: 'transform .35s ease'
                  },
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    borderColor: alpha(accent, 0.65),
                    boxShadow: `0 20px 45px ${alpha(accent, 0.18)}`
                  },
                  '&:hover::after': { transform: 'scale(1.35)' }
                }}
              >
                <Stack height="100%" justifyContent="space-between" spacing={2}>
                  <Stack direction="row" justifyContent="space-between">
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        display: 'grid',
                        placeItems: 'center',
                        borderRadius: 3,
                        color: accent,
                        bgcolor: alpha(accent, 0.14)
                      }}
                    >
                      <Icon icon={tool.icon} fontSize={27} />
                    </Box>
                    <Typography
                      fontSize={12}
                      fontWeight={900}
                      color={accent}
                      letterSpacing="0.08em"
                    >
                      TOP {index + 1}
                    </Typography>
                  </Stack>
                  <Box position="relative" zIndex={1}>
                    <Typography fontWeight={800} fontSize={17} noWrap>
                      {t(tool.name)}
                    </Typography>
                    <Typography
                      color="text.secondary"
                      fontSize={12.5}
                      mt={0.4}
                      noWrap
                    >
                      {visitCount > 0
                        ? t('translation:home.popular.visitCount', {
                            count: visitCount
                          })
                        : t(tool.shortDescription)}
                    </Typography>
                  </Box>
                </Stack>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
}
