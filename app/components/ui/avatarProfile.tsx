import { useImageUrl } from '@/app/hooks/useMinioImage';
import { Avatar } from '@mui/material';

interface AvatarProfileProps {
  name: string;
  imageKey: string | null | undefined;
  size?: number;
}
export function AvatarProfile({
  name,
  imageKey,
  size = 34,
}: AvatarProfileProps) {
  const { url: url } = useImageUrl(imageKey);
  const getInitials = (name: string) =>
    name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || '?';
  return (
    <Avatar
      src={url ?? undefined}
      alt={name}
      sx={{
        width: size,
        height: size,
        fontSize: size * 0.41,
        fontWeight: 600,
      }}
    >
      {getInitials(name)}
    </Avatar>
  );
}
