'use client';

import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  IconButton,
  Skeleton,
  Tooltip,
  Typography,
} from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeletedOutlineIcon from '@mui/icons-material/DeleteOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import type { Category } from '@/services/category/category.service';
import { useAuth } from '@/context/AuthContext';
import { RoleCode } from '@/types';

interface CategoryCardProps {
  categories: Category[];
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
  isDeleting?: boolean;
  isLoading?: boolean;
  isFetchingNextPage?: boolean;
}

export function CategoryCard({
  categories,
  onEdit,
  onDelete,
  isDeleting = false,
  isLoading = false,
  isFetchingNextPage = false,
}: CategoryCardProps) {
  const { user } = useAuth();

  const rolesAllowedToManage: RoleCode[] = [
    RoleCode.ADMIN,
    RoleCode.SUPER_ADMIN,
  ];
  const canManage = user ? rolesAllowedToManage.includes(user.roleCode) : false;

  const items = categories;
  const skeletonCount = isLoading ? 8 : isFetchingNextPage ? 4 : 0;

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)',
          lg: 'repeat(4, 1fr)',
        },
        gap: 3,
      }}
    >
      {isLoading
        ? Array.from({ length: skeletonCount }, (_, index) => (
            <CategorySkeletonCard key={`category-skeleton-${index}`} />
          ))
        : items.map((category) => (
            <Card
              key={category.id}
              elevation={0}
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                border: 1,
                borderColor: 'divider',
                borderRadius: 3,
                overflow: 'hidden',
                transition: 'all 0.2s ease',
                '&:hover': {
                  borderColor: 'primary.main',
                  transform: 'translateY(-4px)',
                  boxShadow: 3,
                },
              }}
            >
              {/* Category image */}
              <Box
                sx={{
                  height: 160,
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'action.hover',
                  overflow: 'hidden',
                }}
              >
                {category.image ? (
                  <Box
                    component="img"
                    src={category.image}
                    alt={category.name}
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                ) : (
                  <CategoryOutlinedIcon
                    sx={{
                      fontSize: 56,
                      color: 'text.disabled',
                    }}
                  />
                )}
              </Box>

              {/* Category information */}
              <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
                <Typography variant="h6" gutterBottom noWrap>
                  {category.name}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    minHeight: 40,
                  }}
                >
                  {category.desc}
                </Typography>
              </CardContent>

              {/* Admin actions */}
              {canManage && (
                <CardActions
                  sx={{
                    px: 2.5,
                    pb: 2,
                    pt: 0,
                    gap: 1,
                  }}
                >
                  <Button
                    size="small"
                    variant="outlined"
                    color="primary"
                    startIcon={<EditOutlinedIcon />}
                    onClick={() => onEdit(category)}
                    sx={{ flex: 1 }}
                  >
                    Edit Category
                  </Button>
                  <Tooltip title="Delete category">
                    <span>
                      <IconButton
                        aria-label={`Delete ${category.name}`}
                        color="error"
                        disabled={isDeleting}
                        onClick={() => onDelete(category)}
                        sx={{
                          border: 1,
                          borderColor: 'divider',
                          borderRadius: 1,
                        }}
                      >
                        <DeletedOutlineIcon />
                      </IconButton>
                    </span>
                  </Tooltip>
                </CardActions>
              )}
            </Card>
          ))}
      {skeletonCount > 0 && !isLoading
        ? Array.from({ length: skeletonCount }, (_, index) => (
            <CategorySkeletonCard key={`next-category-skeleton-${index}`} />
          ))
        : null}
    </Box>
  );
}

function CategorySkeletonCard() {
  return (
    <Card
      aria-hidden="true"
      sx={{
        height: '100%',
        border: 1,
        borderColor: 'divider',
        borderRadius: 3,
        overflow: 'hidden',
      }}
    >
      <Skeleton variant="rectangular" height={160} animation="wave" />
      <CardContent sx={{ p: 2.5 }}>
        <Skeleton variant="text" width="70%" height={32} animation="wave" />
        <Skeleton variant="text" width="100%" animation="wave" />
        <Skeleton variant="text" width="85%" animation="wave" />
      </CardContent>
      <CardActions sx={{ px: 2.5, pb: 2, pt: 0 }}>
        <Skeleton variant="rounded" width="100%" height={32} animation="wave" />
      </CardActions>
    </Card>
  );
}
