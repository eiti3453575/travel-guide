import { Typography, Button } from '@mui/material';
import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <>
      <title>הדף לא נמצא - מדריך טיולים</title>
      <Typography variant="h4" gutterBottom>
        404 - הדף לא נמצא
      </Typography>
      <Button component={Link} to="/" variant="contained">
        חזרה לדף הבית
      </Button>
    </>
  );
}