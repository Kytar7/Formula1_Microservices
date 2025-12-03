import { useState } from 'react';
import {
  Box,
  Button,
  Paper,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

type User = {
  username: string;
  password: string;
};

// Небольшой "логин для вида".
// Сейчас он НИКАК не используется в приложении и не ходит на backend,
// так что ничего не ломает. Можно будет подключить его в App.tsx позже.
export function Login() {
  const [user, setUser] = useState<User>({ username: '', password: '' });
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [openError, setOpenError] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = () => {
    // "Фейковая" аутентификация: просто проверяем, что поля заполнены,
    // и кладём тестовый токен в sessionStorage.
    if (!user.username || !user.password) {
      setOpenError(true);
      return;
    }

    sessionStorage.setItem('jwt', 'FAKE_JWT_TOKEN_FOR_DEMO');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('jwt');
    setIsAuthenticated(false);
    setUser({ username: '', password: '' });
  };

  if (isAuthenticated) {
    return (
      <Box display="flex" justifyContent="center" mt={6}>
        <Paper elevation={3} sx={{ p: 4, minWidth: 360 }}>
          <Stack spacing={2} alignItems="flex-start">
            <Typography variant="h6" gutterBottom>
              Вы успешно вошли
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Здесь могла бы быть защищённая часть интерфейса. Сейчас это только демонстрационный
              экран, который ни на что не влияет.
            </Typography>
            <Button variant="outlined" color="primary" onClick={handleLogout}>
              Выйти
            </Button>
          </Stack>
        </Paper>
      </Box>
    );
  }

  return (
    <Box display="flex" justifyContent="center" mt={6}>
      <Paper elevation={3} sx={{ p: 4, minWidth: 360 }}>
        <Stack spacing={2} alignItems="stretch">
          <Typography variant="h6" textAlign="center">
            Вход в систему
          </Typography>
          <TextField
            name="username"
            label="Имя пользователя"
            value={user.username}
            onChange={handleChange}
            autoComplete="username"
          />
          <TextField
            type="password"
            name="password"
            label="Пароль"
            value={user.password}
            onChange={handleChange}
            autoComplete="current-password"
          />
          <Button variant="contained" color="primary" onClick={handleLogin}>
            Войти
          </Button>
        </Stack>
        <Snackbar
          open={openError}
          autoHideDuration={3000}
          onClose={() => setOpenError(false)}
          message="Введите логин и пароль"
        />
      </Paper>
    </Box>
  );
}



