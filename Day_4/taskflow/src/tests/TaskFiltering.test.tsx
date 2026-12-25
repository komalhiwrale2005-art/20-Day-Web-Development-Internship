
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import TaskDashboard from '../pages/TaskDashboard';

describe('Task Filtering', () => {
  it('should search tasks by title', async () => {
    const user = userEvent.setup();

    render(<TaskDashboard />);

    await user.type(screen.getByRole('searchbox'), 'Learn React');

    expect(screen.getByText('Learn React')).toBeInTheDocument();
    expect(screen.queryByText('Complete Assignment')).not.toBeInTheDocument();
  });

  it('should filter Pending tasks', async () => {
    const user = userEvent.setup();

    render(<TaskDashboard />);

    await user.selectOptions(
      screen.getByLabelText('Status:'),
      'Pending'
    );

    expect(screen.getByText('Learn React')).toBeInTheDocument();
    expect(screen.queryByText('Complete Assignment')).not.toBeInTheDocument();
  });

  it('should filter Completed tasks', async () => {
    const user = userEvent.setup();

    render(<TaskDashboard />);

    await user.type(screen.getByLabelText('Task Title'), 'Finish Testing');
    await user.type(
      screen.getByLabelText('Description'),
      'Complete all test cases'
    );

    await user.selectOptions(
      screen.getByLabelText('Status'),
      'Completed'
    );

    await user.click(screen.getByRole('button', { name: '+ Add Task' }));

    await user.selectOptions(
      screen.getByLabelText('Status:'),
      'Completed'
    );

    expect(screen.getByText('Finish Testing')).toBeInTheDocument();
    expect(screen.queryByText('Learn React')).not.toBeInTheDocument();
  });

  it('should apply search and status filters together', async () => {
    const user = userEvent.setup();

    render(<TaskDashboard />);

    await user.type(screen.getByRole('searchbox'), 'Complete');

    await user.selectOptions(
      screen.getByLabelText('Status:'),
      'In Progress'
    );

    expect(screen.getByText('Complete Assignment')).toBeInTheDocument();
    expect(screen.queryByText('Learn React')).not.toBeInTheDocument();
  });
});
