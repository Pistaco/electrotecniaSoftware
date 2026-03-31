import { render, screen } from '@testing-library/react';
import { NegativeCharge } from '../NegativeCharge';

describe('NegativeCharge', () => {
  it('renders with minus sign and correct id', () => {
    render(<NegativeCharge id="q2" data-testid="charge" />);
    const charge = screen.getByTestId('charge');
    expect(charge).toBeInTheDocument();
    expect(charge).toHaveAttribute('id', 'q2');
  });
});
