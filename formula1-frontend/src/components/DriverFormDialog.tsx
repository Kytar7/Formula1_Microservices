import { useState } from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from '@mui/material';
import type { DriverPayload } from '../types';

interface DriverFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (driver: DriverPayload) => Promise<void>;
}

const EMPTY_DRIVER: DriverPayload = {
  name: '',
  nationality: '',
  age: 0,
  teamName: '',
};

export function DriverFormDialog({ open, onClose, onSubmit }: DriverFormDialogProps) {
  const [formState, setFormState] = useState<DriverPayload>(EMPTY_DRIVER);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange =
    (field: keyof DriverPayload) => (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = field === 'age' ? Number(event.target.value) : event.target.value;
      setFormState((prev) => ({ ...prev, [field]: value }));
    };

  const handleClose = () => {
    if (isSubmitting) return;
    setFormState(EMPTY_DRIVER);
    onClose();
  };

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      await onSubmit(formState);
      setFormState(EMPTY_DRIVER);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Новый пилот</DialogTitle>
      <DialogContent>
        <Stack spacing={2} mt={1}>
          <TextField
            label="Имя и фамилия"
            value={formState.name}
            onChange={handleChange('name')}
            autoFocus
            required
          />
          <TextField
            label="Национальность"
            value={formState.nationality}
            onChange={handleChange('nationality')}
            required
          />
          <TextField
            label="Возраст"
            type="number"
            value={formState.age}
            onChange={handleChange('age')}
            required
            inputProps={{ min: 18, max: 60 }}
          />
          <TextField
            label="Команда"
            value={formState.teamName}
            onChange={handleChange('teamName')}
            required
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={isSubmitting}>
          Отмена
        </Button>
        <Button onClick={handleSubmit} variant="contained" disabled={isSubmitting}>
          Сохранить
        </Button>
      </DialogActions>
    </Dialog>
  );
}

