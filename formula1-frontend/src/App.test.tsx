import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App component', () => {
  it('renders main header text', () => {
    render(<App />);

    expect(screen.getByText(/Formula 1 Control Center/i)).toBeInTheDocument();
  });
});



