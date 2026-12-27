import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import {
  Alert,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  CircularProgress,
  Stack,
  Typography,
} from '@mui/material';
import { getSiteById } from '../api/sitesApi';


export default function SiteDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();


  const [site, setSite] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(false);


  useEffect(() => {
    const controller = new AbortController();


    async function loadSite() {
      setLoading(true);
      setNotFound(false);
      setError(false);
      setSite(null);


      try {
        const data = await getSiteById(id, controller.signal);
        setSite(data);
      } catch (err) {
        if (err.name === 'AbortError') return;
        if (err.status === 404) {
          setNotFound(true);
        } else {
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }


    loadSite();


    return () => {
      controller.abort();
    };
  }, [id]);


  if (loading) {
    return (
      <>
        <title>טוען אתר... - מדריך טיולים</title>
        <Stack direction="row" spacing={2} alignItems="center" sx={{ py: 4 }}>
          <CircularProgress size={24} />
          <Typography>טוען...</Typography>
        </Stack>
      </>
    );
  }


  if (notFound) {
    return (
      <>
        <title>האתר לא נמצא - מדריך טיולים</title>
        <Stack spacing={2} alignItems="flex-start">
          <Alert severity="warning">האתר לא נמצא</Alert>
          <Button component={Link} to="/sites" variant="contained">
            חזרה לרשימת האתרים
          </Button>
        </Stack>
      </>
    );
  }


  if (error) {
    return (
      <>
        <title>שגיאת טעינה - מדריך טיולים</title>
        <Stack spacing={2} alignItems="flex-start">
          <Alert severity="error">הטעינה נכשלה</Alert>
          <Button variant="outlined" onClick={() => navigate(-1)}>
            חזרה
          </Button>
        </Stack>
      </>
    );
  }


  return (
    <>
      <title>{`${site.name} - מדריך טיולים`}</title>


      <Card variant="outlined" sx={{ maxWidth: 600 }}>
        <CardContent>
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            sx={{ mb: 2 }}
          >
            <Typography variant="h4">{site.name}</Typography>
            <Chip label={`אזור: ${site.area}`} color="primary" />
          </Stack>
          <Typography variant="body1">{site.description}</Typography>
        </CardContent>
        <CardActions>
          <Button variant="outlined" onClick={() => navigate(-1)}>
            חזרה
          </Button>
        </CardActions>
      </Card>
    </>
  );
}