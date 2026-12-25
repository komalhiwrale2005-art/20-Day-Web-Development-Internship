
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import SearchBar from '../components/SearchBar';

describe('SearchBar Component', () => {
  it('should display the search input', () => {
    render(<SearchBar value="" onChange={() => {}} />);

    expect(screen.getByRole('searchbox')).toBeInTheDocument();
  });

  it('should allow users to type search text', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(<SearchBar value="" onChange={handleChange} />);

    await user.type(screen.getByRole('searchbox'), 'React');

    expect(handleChange).toHaveBeenCalled();
  });

  it('should display the current search value', () => {
    render(<SearchBar value="TaskFlow" onChange={() => {}} />);

    expect(screen.getByRole('searchbox')).toHaveValue('TaskFlow');
  });
});
