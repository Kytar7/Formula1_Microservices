import { useMemo, useState } from 'react';
import {
  Box,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from '@mui/material';
import type { Driver } from '../types';

interface DriverTableProps {
  drivers: Driver[];
  isLoading: boolean;
}

const HEADERS = [
  { id: 'name', label: 'Пилот' },
  { id: 'nationality', label: 'Национальность' },
  { id: 'age', label: 'Возраст' },
  { id: 'teamName', label: 'Команда' },
];

export function DriverTable({ drivers, isLoading }: DriverTableProps) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const paginatedDrivers = useMemo(
    () => drivers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [drivers, page, rowsPerPage],
  );

  const handleChangePage = (_: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Paper elevation={3} sx={{ overflow: 'hidden' }}>
      <TableContainer sx={{ maxHeight: 520 }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {HEADERS.map((header) => (
                <TableCell key={header.id}>{header.label}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={HEADERS.length}>
                  <Box display="flex" justifyContent="center" py={4}>
                    <Typography color="text.secondary">Загружаем пилотов...</Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : paginatedDrivers.length > 0 ? (
              paginatedDrivers.map((driver) => (
                <TableRow hover key={driver.id}>
                  <TableCell>
                    <Typography fontWeight={600}>{driver.name}</Typography>
                  </TableCell>
                  <TableCell>{driver.nationality}</TableCell>
                  <TableCell>
                    <Chip color="primary" variant="outlined" label={`${driver.age} лет`} size="small" />
                  </TableCell>
                  <TableCell>{driver.teamName}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={HEADERS.length}>
                  <Box textAlign="center" py={6}>
                    <Typography variant="h6" gutterBottom>
                      Пока нет данных
                    </Typography>
                    <Typography color="text.secondary">
                      Добавьте первого пилота при помощи кнопки «Новый пилот».
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={drivers.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
        labelRowsPerPage="Строк на страницу"
      />
    </Paper>
  );
}


