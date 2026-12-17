'use client';

import { Box, Button, Chip, Stack, Typography } from '@mui/material';
import ClearAllOutlinedIcon from '@mui/icons-material/ClearAllOutlined';

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterGroup {
  id: string;
  label: string;
  options: FilterOption[];
  selectionMode?: 'single' | 'multiple';
}

export type FilterValues = Record<string, string[]>;

interface FilterChipsProps {
  groups: FilterGroup[];
  value: FilterValues;
  onChange: (filters: FilterValues) => void;
}

export function FilterChips({ groups, value, onChange }: FilterChipsProps) {
  const hasActiveFilters = Object.values(value).some(
    (selected) => selected.length > 0,
  );

  const handleToggle = (group: FilterGroup, optionValue: string) => {
    const currentValues = value[group.id] ?? [];
    const isSelected = currentValues.includes(optionValue);

    let nextValues: string[];

    if (isSelected) {
      nextValues = currentValues.filter((item) => item !== optionValue);
    } else if (group.selectionMode === 'single') {
      nextValues = [optionValue];
    } else {
      nextValues = [...currentValues, optionValue];
    }

    onChange({
      ...value,
      [group.id]: nextValues,
    });
  };

  const handleClearAll = () => {
    onChange({});
  };

  return (
    <Stack spacing={2}>
      {groups.map((group) => {
        const selectedValues = value[group.id] ?? [];

        return (
          <Box key={group.id}>
            <Typography
              variant="subtitle2"
              color="text.secondary"
              sx={{ mb: 1 }}
            >
              {group.label}
            </Typography>

            <Stack direction="row">
              {group.options.map((option) => {
                const selected = selectedValues.includes(option.value);

                return (
                  <Chip
                    key={option.value}
                    label={option.label}
                    clickable
                    size="medium"
                    color={selected ? 'primary' : 'default'}
                    variant={selected ? 'filled' : 'outlined'}
                    onClick={() => handleToggle(group, option.value)}
                    sx={{
                      borderRadius: 2,
                      fontWeight: selected ? 600 : 400,
                      transition: 'all 150ms ease',
                    }}
                  />
                );
              })}
            </Stack>
          </Box>
        );
      })}

      {hasActiveFilters && (
        <Stack direction="row">
          <Button
            size="small"
            color="inherit"
            startIcon={<ClearAllOutlinedIcon />}
            onClick={handleClearAll}
            sx={{
              textTransform: 'none',
              color: 'text.secondary',
            }}
          >
            Clear all filters
          </Button>
        </Stack>
      )}
    </Stack>
  );
}
