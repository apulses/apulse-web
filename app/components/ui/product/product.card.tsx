'use client';

import {
  Box,
  Card,
  CardContent,
  Chip,
  IconButton,
  Skeleton,
  Stack,
  Typography,
  Tooltip,
  Divider,
} from '@mui/material';

import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import type { Product } from '@/services/product/product.service';

const textBold = {
  fontWeight: 800,
  textDecoration: 'underline',
};
interface ProductCardProps {
  products: Product[];
  isLoading?: boolean;
  isFetchingNextPage?: boolean;
  isDeleting?: boolean;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

function formatDate(value: string): string {
  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString(undefined, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
}

function formatPrice(value: string): string {
  const amount = Number(value);

  return Number.isFinite(amount) ? amount.toFixed(2) : value;
}

export function ProductCard({
  products,
  isLoading = false,
  isFetchingNextPage = false,
  isDeleting = false,
  onEdit,
  onDelete,
}: ProductCardProps) {
  const skeletonCount = isLoading ? 8 : isFetchingNextPage ? 4 : 0;

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, minmax(0, 1fr))',
          md: 'repeat(3, minmax(0, 1fr))',
          xl: 'repeat(4, minmax(0, 1fr))',
        },
        gap: { xs: 2, md: 2.5 },
      }}
    >
      {isLoading
        ? Array.from({ length: skeletonCount }, (_, index) => (
            <ProductSkeletonCard key={`skeleton-${index}`} />
          ))
        : products.map((product) => {
            const isOutOfStock = product.stockQuantity <= 0;
            const isLowStock =
              product.stockQuantity > 0 && product.stockQuantity <= 5;

            return (
              <Card
                key={product.id}
                elevation={0}
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                  transition: 'all 200ms ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: (theme) => theme.shadows[5],
                    borderColor: 'primary.main',
                  },
                  '&:hover .product-image': {
                    transform: 'scale(1.06)',
                  },
                }}
              >
                {/* Image */}
                <Box
                  sx={{
                    position: 'relative',
                    height: 210,
                    overflow: 'hidden',
                    bgcolor: 'action.hover',
                  }}
                >
                  {product.image ? (
                    <Box
                      component="img"
                      className="product-image"
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 350ms ease',
                      }}
                    />
                  ) : (
                    <Stack
                      spacing={1}
                      sx={{
                        height: '100%',
                        color: 'text.disabled',
                      }}
                    >
                      <ImageOutlinedIcon sx={{ fontSize: 44 }} />
                      <Typography variant="caption">
                        No image available
                      </Typography>
                    </Stack>
                  )}

                  {/* Status */}
                  <Chip
                    size="small"
                    label={product.isActive ? 'Active' : 'Inactive'}
                    color={product.isActive ? 'success' : 'default'}
                    sx={{
                      position: 'absolute',
                      top: 14,
                      left: 14,
                      fontWeight: 600,
                      bgcolor: product.isActive
                        ? 'success.main'
                        : 'background.paper',
                      color: product.isActive
                        ? 'success.contrastText'
                        : 'text.secondary',
                    }}
                  />

                  {/* Actions */}
                  <Stack
                    direction="row"
                    spacing={0.75}
                    sx={{
                      position: 'absolute',
                      top: 10,
                      right: 10,
                    }}
                  >
                    <Tooltip title="Edit product">
                      <IconButton
                        size="small"
                        onClick={() => onEdit(product)}
                        sx={{
                          bgcolor: 'background.paper',
                          boxShadow: 1,
                          '&:hover': {
                            bgcolor: 'primary.main',
                            color: 'primary.contrastText',
                          },
                        }}
                      >
                        <EditOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Delete product">
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => onDelete(product)}
                        disabled={isDeleting}
                        sx={{
                          bgcolor: 'background.paper',
                          boxShadow: 1,
                          '&:hover': {
                            bgcolor: 'error.main',
                            color: 'error.contrastText',
                          },
                        }}
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </Box>

                {/* Content */}
                <CardContent
                  sx={{
                    p: 2.25,
                    display: 'flex',
                    flexDirection: 'column',
                    flexGrow: 1,
                    '&:last-child': { pb: 2.25 },
                  }}
                >
                  {/* Name and category */}
                  <Box>
                    <Typography
                      variant="subtitle1"

                      noWrap
                      title={product.name}
                    >
                      {product.name}
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                      {product.category?.name ?? 'Uncategorized'}
                    </Typography>
                  </Box>

                  {/* Description */}
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mt: 1.25,
                      minHeight: 40,
                      display: '-webkit-box',
                      WebkitBoxOrient: 'vertical',
                      WebkitLineClamp: 2,
                      overflow: 'hidden',
                    }}
                  >
                    {product.description || 'No description available.'}
                  </Typography>

                  <Divider sx={{ my: 2 }} />

                  {/* Price */}
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Selling price
                    </Typography>

                    <Typography
                      variant="h5"
                      color="primary.main"
                      sx={{ letterSpacing: '-0.5px' }}
                    >
                      ${formatPrice(product.price)}
                    </Typography>
                  </Box>

                  {/* Cost and stock */}
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 1.25,
                      mt: 2,
                    }}
                  >
                    <Box
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        bgcolor: 'action.hover',
                      }}
                    >
                      <Typography variant="caption" color="text.secondary">
                        Cost price
                      </Typography>

                      <Typography variant="body2">
                        ${formatPrice(product.costPrice)}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        bgcolor: 'action.hover',
                      }}
                    >
                      <Typography variant="caption" color="text.secondary">
                        Available stock
                      </Typography>

                      <Stack direction="row" spacing={0.75}>
                        <Inventory2OutlinedIcon
                          sx={{
                            fontSize: 16,
                            color: isOutOfStock
                              ? 'error.main'
                              : isLowStock
                                ? 'warning.main'
                                : 'text.secondary',
                          }}
                        />

                        <Typography
                          variant="body2"
                          color={
                            isOutOfStock
                              ? 'error.main'
                              : isLowStock
                                ? 'warning.main'
                                : 'text.primary'
                          }
                        >
                          {product.stockQuantity}
                        </Typography>
                      </Stack>
                    </Box>
                  </Box>

                  {/* Stock warning */}
                  {isOutOfStock && (
                    <Typography
                      variant="caption"
                      color="error.main"
                      sx={{ mt: 1 }}
                    >
                      Out of stock
                    </Typography>
                  )}

                  {isLowStock && (
                    <Typography
                      variant="caption"
                      color="warning.main"
                      sx={{ mt: 1 }}
                    >
                      Low stock — consider restocking
                    </Typography>
                  )}

                  <Box sx={{ flexGrow: 1 }} />

                  {/* Dates */}
                  <Stack
                    spacing={0.5}
                    sx={{
                      mt: 2,
                    }}
                  >
                    <Stack direction="row" spacing={0.5}>
                      <Typography
                        variant="caption"
                        color="text.disabled"
                        sx={textBold}
                      >
                        Created On:
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {formatDate(product.createdAt)}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {formatDate(product.updatedAt)}
                      </Typography>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            );
          })}

      {!isLoading &&
        Array.from({ length: skeletonCount }, (_, index) => (
          <ProductSkeletonCard key={`next-skeleton-${index}`} />
        ))}
    </Box>
  );
}

function ProductSkeletonCard() {
  return (
    <Card
      elevation={0}
      sx={{
        overflow: 'hidden',
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Skeleton variant="rectangular" height={210} animation="wave" />

      <CardContent sx={{ p: 2.25 }}>
        <Skeleton variant="text" width="65%" height={30} />
        <Skeleton variant="text" width="35%" />
        <Skeleton variant="text" width="90%" sx={{ mt: 1.5 }} />
        <Skeleton variant="text" width="75%" />
        <Divider sx={{ my: 2 }} />
        <Skeleton variant="text" width="40%" />
        <Skeleton variant="text" width="55%" height={36} />

        <Stack direction="row" spacing={1.25} sx={{ mt: 2 }}>
          <Skeleton variant="rounded" height={58} sx={{ flex: 1 }} />
          <Skeleton variant="rounded" height={58} sx={{ flex: 1 }} />
        </Stack>

        <Skeleton variant="text" width="80%" sx={{ mt: 2 }} />
        <Skeleton variant="text" width="80%" />
      </CardContent>
    </Card>
  );
}
