import { Box, Container, Link, Stack, Typography, alpha } from '@mui/material';
import { Icon } from '@iconify/react';

const friendlyLinks = [
  { label: '大海个人页', href: 'https://www.dhzyw.cn/' },
  { label: '大海教程', href: 'https://www.dhjc.net/' },
  { label: '大海资源网', href: 'https://www.bczj.online/' }
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        position: 'relative',
        borderTop: '1px solid',
        borderColor: 'divider',
        bgcolor: (theme) => alpha(theme.palette.background.paper, 0.78),
        backdropFilter: 'blur(16px)'
      }}
    >
      <Container maxWidth="xl">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems="center"
          justifyContent="center"
          spacing={{ xs: 1.5, sm: 2.5 }}
          sx={{ py: { xs: 3, sm: 2.5 } }}
        >
          <Stack direction="row" spacing={0.8} alignItems="center">
            <Icon icon="solar:link-circle-bold-duotone" fontSize={20} />
            <Typography
              component="span"
              color="text.secondary"
              fontSize={14}
              fontWeight={700}
              whiteSpace="nowrap"
            >
              友情链接
            </Typography>
          </Stack>

          <Stack
            component="nav"
            aria-label="友情链接"
            direction="row"
            justifyContent="center"
            flexWrap="wrap"
            gap={{ xs: 1, sm: 1.25 }}
          >
            {friendlyLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                underline="none"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.5,
                  px: 1.4,
                  py: 0.65,
                  borderRadius: 2,
                  color: 'text.primary',
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.07),
                  fontSize: 14,
                  fontWeight: 700,
                  transition: 'color .2s ease, background-color .2s ease',
                  '&:hover': {
                    color: 'primary.main',
                    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.14)
                  }
                }}
              >
                {link.label}
                <Icon icon="solar:arrow-right-up-linear" fontSize={15} />
              </Link>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
