import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  List,
  ListItemButton,
  ListItemText,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { getAllSites } from '../api/sitesApi';


export default function SitesPage() {
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);


  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();


  const q = searchParams.get('q') ?? '';


  useEffect(() => {
    const controller = new AbortController();


    async function loadSites() {
      setLoading(true);
      setError(false);
      try {
        const data = await getAllSites(controller.signal);
        setSites(data);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(true);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }


    loadSites();


    return () => {
      controller.abort();
    };
  }, []);


  function handleSearchSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = String(formData.get('q') ?? '').trim();


    if (query) {
      setSearchParams({ q: query });
    } else {
      setSearchParams({});
    }
  }


  function handleRandomSite() {
    if (sites.length === 0) return;
    const randomIndex = Math.floor(Math.random() * sites.length);
    const randomSite = sites[randomIndex];
    navigate(`/sites/${randomSite.id}`);
  }


  const filteredSites = q
    ? sites.filter((site) =>
        site.name.toLowerCase().includes(q.trim().toLowerCase())
      )
    : sites;


  return (
    <>
      <title>כל האתרים - מדריך טיולים</title>


      <Typography variant="h4" gutterBottom>
        אתרי טיול
      </Typography>


      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ mb: 3 }}
        alignItems={{ sm: 'center' }}
      >
        <Box
          component="form"
          onSubmit={handleSearchSubmit}
          sx={{ display: 'flex', gap: 1, flexGrow: 1 }}
        >
          <TextField
            key={q}
            name="q"
            label="חיפוש אתר"
            defaultValue={q}
            size="small"
            fullWidth
          />
          <Button type="submit" variant="contained">
            חיפוש
          </Button>
        </Box>


        <Button
          variant="outlined"
          onClick={handleRandomSite}
          disabled={loading || error || sites.length === 0}
        >
          אתר אקראי
        </Button>
      </Stack>


      {loading && (
        <Stack direction="row" spacing={2} alignItems="center" sx={{ py: 4 }}>
          <CircularProgress size={24} />
          <Typography>טוען...</Typography>
        </Stack>
      )}


      {!loading && error && (
        <Alert severity="error">הטעינה נכשלה</Alert>
      )}


      {!loading && !error && filteredSites.length === 0 && (
        <Alert severity="info">לא נמצאו אתרים</Alert>
      )}


      {!loading && !error && filteredSites.length > 0 && (
        <Paper variant="outlined">
          <List disablePadding>
            {filteredSites.map((site) => (
              <ListItemButton
                key={site.id}
                component={Link}
                to={`/sites/${site.id}`}
                divider
              >
                <ListItemText primary={site.name} secondary={site.area} />
              </ListItemButton>
            ))}
          </List>
        </Paper>
      )}
    </>
  );
}