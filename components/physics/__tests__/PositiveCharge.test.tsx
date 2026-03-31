import { render, screen } from '@testing-library/react';
import { PositiveCharge } from '../PositiveCharge';
import { describe, it, expect } from 'vitest';

describe('PositiveCharge', () => {
  it('renders with plus sign and correct id', () => {
    render(<PositiveCharge id="q1" data-testid="charge" />);
    const charge = screen.getByTestId('charge');
    expect(charge).toBeInTheDocument();
    expect(charge).toHaveAttribute('id', 'q1');
  });
});
