
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import Input from '../components/Input';

describe('Input Component', () => {
  it('should display the input label', () => {
    render(
      <Input
        label="Task Title"
        value=""
        onChange={() => {}}
      />
    );

    expect(screen.getByLabelText('Task Title')).toBeInTheDocument();
  });

  it('should allow users to type text', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <Input
        label="Task Title"
        value=""
        onChange={handleChange}
      />
    );

    await user.type(screen.getByLabelText('Task Title'), 'Learn React');

    expect(handleChange).toHaveBeenCalled();
  });

  it('should display validation error', () => {
    render(
      <Input
        label="Task Title"
        value=""
        onChange={() => {}}
        error="Title is required"
      />
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Title is required');
  });
});
