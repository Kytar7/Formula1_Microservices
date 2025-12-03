import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  AppBar,
  Box,
  Button,
  Container,
  CssBaseline,
  IconButton,
  Snackbar,
  Stack,
  ThemeProvider,
  Toolbar,
  Tooltip,
  Typography,
  createTheme,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import RefreshIcon from '@mui/icons-material/Refresh';
import { DriverTable } from './components/DriverTable';
import { DriverFormDialog } from './components/DriverFormDialog';
import { fetchDrivers, createDriver } from './api/drivers';
import type { Driver, DriverPayload } from './types';

function App() {
  const [colorMode, setColorMode] = useState<'light' | 'dark'>('dark');
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: colorMode,
          primary: { main: '#d50000' },
          secondary: { main: '#ffea00' },
          background: {
            default: colorMode === 'dark' ? '#0f1115' : '#f8f9fb',
            paper: colorMode === 'dark' ? '#1b1f27' : '#ffffff',
          },
        },
        shape: {
          borderRadius: 12,
        },
        typography: {
          fontFamily: ['Roboto', 'Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont'].join(','),
          h4: {
            fontWeight: 700,
          },
        },
      }),
    [colorMode],
  );

  const loadDrivers = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await fetchDrivers();
      setDrivers(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при загрузке пилотов');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDrivers();
  }, [loadDrivers]);

  const handleCreateDriver = async (payload: DriverPayload) => {
    try {
      const newDriver = await createDriver(payload);
      setDrivers((prev) => [newDriver, ...prev]);
      setSuccessMessage('Пилот успешно добавлен');
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось сохранить пилота');
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="sticky" elevation={0}>
        <Toolbar>
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Formula 1 Control Center
            </Typography>
            <Typography variant="body2" color="rgba(255,255,255,0.7)">
              Управление пилотами через Spring Boot backend
            </Typography>
          </Box>
          <Box flexGrow={1} />
          <Stack direction="row" spacing={1} alignItems="center">
            <Tooltip title={colorMode === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему'}>
              <IconButton
                color="inherit"
                aria-label="toggle color mode"
                onClick={() => setColorMode(colorMode === 'light' ? 'dark' : 'light')}
              >
                {colorMode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
              </IconButton>
            </Tooltip>
            <Tooltip title="Обновить список пилотов">
              <IconButton color="inherit" aria-label="refresh drivers" onClick={loadDrivers}>
                <RefreshIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Добавить нового пилота">
              <span>
                <Button
                  color="secondary"
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => setDialogOpen(true)}
                >
                  Новый пилот
                </Button>
              </span>
            </Tooltip>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 5 }}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="h4" gutterBottom>
              Список пилотов
            </Typography>
            <Typography color="text.secondary">
              Здесь отображаются данные, полученные из микросервиса driver-service.
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" onClose={() => setError(null)}>
              {error}
            </Alert>
          )}

          <DriverTable drivers={drivers} isLoading={isLoading} />
        </Stack>
      </Container>

      <DriverFormDialog open={dialogOpen} onClose={() => setDialogOpen(false)} onSubmit={handleCreateDriver} />

      <Snackbar
        open={Boolean(successMessage)}
        autoHideDuration={3000}
        onClose={() => setSuccessMessage(null)}
        message={successMessage}
      />
    </ThemeProvider>
  );
}

export default App;

