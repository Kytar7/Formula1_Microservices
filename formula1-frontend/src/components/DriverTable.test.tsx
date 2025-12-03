import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { DriverTable } from './DriverTable';
import type { Driver } from '../types';

const MOCK_DRIVERS: Driver[] = [
  { id: 1, name: 'Max Verstappen', nationality: 'Dutch', age: 26, teamName: 'Red Bull Racing' },
  { id: 2, name: 'Lewis Hamilton', nationality: 'British', age: 39, teamName: 'Mercedes' },
];

describe('DriverTable component', () => {
  it('renders table headers and driver rows', () => {
    render(<DriverTable drivers={MOCK_DRIVERS} isLoading={false} />);

    // Заголовки таблицы
    expect(screen.getByText(/Пилот/i)).toBeInTheDocument();
    expect(screen.getByText(/Национальность/i)).toBeInTheDocument();
    expect(screen.getByText(/Возраст/i)).toBeInTheDocument();
    expect(screen.getByText(/Команда/i)).toBeInTheDocument();

    // Данные пилотов
    expect(screen.getByText(/Max Verstappen/i)).toBeInTheDocument();
    expect(screen.getByText(/Lewis Hamilton/i)).toBeInTheDocument();
  });

  it('renders loading state', () => {
    render(<DriverTable drivers={[]} isLoading />);

    expect(screen.getByText(/Загружаем пилотов/i)).toBeInTheDocument();
  });

  it('renders empty state when no drivers', () => {
    render(<DriverTable drivers={[]} isLoading={false} />);

    expect(screen.getByText(/Пока нет данных/i)).toBeInTheDocument();
  });
});



