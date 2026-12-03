import { Box, Button, Container, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import SearchOffOutlinedIcon from '@mui/icons-material/SearchOffOutlined';

import { ROUTE_PATHS } from '@/router/route-paths';

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: 2,
        }}
      >
        <SearchOffOutlinedIcon
          sx={{
            fontSize: 80,
            color: 'text.secondary',
          }}
        />

        <Typography
          variant="h1"
          color="primary.main"
          sx={{ fontSize: { xs: '5rem', md: '7rem' } }}
        >
          404
        </Typography>

        <Typography variant="h5">Page Not Found</Typography>

        <Typography color="text.secondary">
          Sorry, the page you&apos;re looking for doesn&apos;t exist or may have
          been moved. Let&apos;s get you back on track.
        </Typography>

        <Button
          variant="contained"
          startIcon={<HomeOutlinedIcon />}
          onClick={() => navigate(ROUTE_PATHS.dashboard, { replace: true })}
          sx={{
            mt: 2,
            px: 4,
            py: 1.2,
            borderRadius: 2,
            textTransform: 'none',
          }}
        >
          Back to Dashboard
        </Button>
      </Box>
    </Container>
  );
}

export default NotFoundPage;
