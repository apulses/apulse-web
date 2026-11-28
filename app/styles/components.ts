export const componentStyles = {
  navbar: {
    bgcolor: 'background.paper',
    color: 'text.primary',
    borderBottom: 1,
    borderColor: 'divider',
    maxWidth: { xs: 'calc(100% - 16px)', sm: '90%' },
    borderRadius: 2,
    margin: { xs: '8px auto', sm: '15px auto' },
  },
  navbarToolbar: {
    minHeight: { xs: 56, sm: 64 },
    px: { xs: 1, sm: 3 },
    display: 'flex',
    justifyContent: 'space-between',
  },
  navbarBrand: {
    color: 'text.primary',
    fontWeight: 700,
    letterSpacing: '-0.4px',
    textDecoration: 'none',
  },
  alignCenter: {
    display: 'flex',
    alignItems: 'center',
    gap: { xs: 0.25, sm: 1 },
  },
  actionButton: {
    color: 'text.secondary',
  },
  breadcrumb: {
    maxWidth: { xs: '100%', sm: '90%' },
    margin: '0 auto',
    px: { xs: 1, sm: 3 },
    '& .MuiBreadcrumbs-separator': {
      color: 'text.disabled',
    },
  },
  profilePage: {
    width: '100%',
    maxWidth: 1000,
    mx: 'auto',
    pb: 4,
  },
  profileCard: {
    border: 1,
    borderColor: 'divider',
    borderRadius: 3,
    bgcolor: 'background.paper',
  },
  profileSectionHeader: {
    px: { xs: 2.5, sm: 3 },
    py: 2,
    bgcolor: 'action.hover',
    display: 'flex',
    alignItems: 'center',
    gap: 1.25,
  },
  profileCardContent: {
    p: { xs: 2.5, sm: 3 },
  },
  profileIdentityContent: {
    p: { xs: 2.5, sm: 3 },
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 1.5,
    textAlign: 'center',
  },
  profileDetailsGrid: {
    display: 'grid',
    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
    columnGap: 3,
    rowGap: 2.5,
  },
  profileDetail: {
    display: 'flex',
    flexDirection: 'column',
    minWidth: 0,
    gap: 0.5,
  },
  profileDetailLabel: {
    color: 'text.secondary',
    fontSize: 12,
    fontWeight: 500,
  },
  profileDetailValue: {
    color: 'text.primary',
    fontSize: 14,
    fontWeight: 500,
    overflowWrap: 'anywhere',
  },
} as const;
