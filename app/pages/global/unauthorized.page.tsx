import { Box, Button, Container, Typography } from '@mui/material';
import BlockOutlinedIcon from '@mui/icons-material/BlockOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import { useNavigate } from 'react-router-dom';

import { ROUTE_PATHS } from '@/router/route-paths';

function UnauthorizedPage() {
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
          px: 2,
        }}
      >
        <BlockOutlinedIcon
          sx={{
            fontSize: 80,
            color: 'error.main',
          }}
        />

        <Typography
          variant="h1"
          color="error.main"
          sx={{
            fontSize: { xs: '5rem', md: '7rem' },
            lineHeight: 1,
          }}
        >
          403
        </Typography>

        <Typography variant="h5">Access Denied</Typography>

        <Typography color="text.secondary" sx={{ maxWidth: 380 }}>
          Sorry, you don&apos;t have permission to access this page. Please
          contact your administrator if you believe this is a mistake.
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

export default UnauthorizedPage;
