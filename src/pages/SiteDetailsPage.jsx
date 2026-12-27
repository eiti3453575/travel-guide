import { Typography } from '@mui/material';
import { useParams } from 'react-router';

export default function SiteDetailsPage() {
  const { id } = useParams();
  return <Typography variant="h5">פרטי אתר: {id}</Typography>;
}