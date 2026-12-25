
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import TaskDashboard from '../pages/TaskDashboard';

describe('TaskDashboard Component', () => {
  it('should display validation errors when form is empty', async () => {
    const user = userEvent.setup();

    render(<TaskDashboard />);

    await user.click(screen.getByRole('button', { name: '+ Add Task' }));

    expect(screen.getByText('Task title is required')).toBeInTheDocument();
    expect(screen.getByText('Description is required')).toBeInTheDocument();
  });

  it('should display an error when task title is empty', async () => {
    const user = userEvent.setup();

    render(<TaskDashboard />);

    await user.type(
      screen.getByLabelText('Description'),
      'Practice React components'
    );

    await user.click(screen.getByRole('button', { name: '+ Add Task' }));

    expect(screen.getByText('Task title is required')).toBeInTheDocument();
  });

  it('should display an error when description is empty', async () => {
    const user = userEvent.setup();

    render(<TaskDashboard />);

    await user.type(screen.getByLabelText('Task Title'), 'Learn React');

    await user.click(screen.getByRole('button', { name: '+ Add Task' }));

    expect(screen.getByText('Description is required')).toBeInTheDocument();
  });

  it('should add a new task successfully', async () => {
    const user = userEvent.setup();

    render(<TaskDashboard />);

    await user.type(screen.getByLabelText('Task Title'), 'Learn TypeScript');
    await user.type(
      screen.getByLabelText('Description'),
      'Practice TypeScript testing'
    );

    await user.click(screen.getByRole('button', { name: '+ Add Task' }));

    expect(screen.getByText('Learn TypeScript')).toBeInTheDocument();
    expect(screen.getByText('Practice TypeScript testing')).toBeInTheDocument();
  });
});
