
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import TaskTable, { type Task } from '../components/TaskTable';

const mockTasks: Task[] = [
  {
    id: 1,
    title: 'Learn React',
    description: 'Practice React components',
    status: 'Pending',
  },
  {
    id: 2,
    title: 'Complete Project',
    description: 'Finish the TaskFlow project',
    status: 'Completed',
  },
];

describe('TaskTable Component', () => {
  it('should display task information', () => {
    render(
      <TaskTable
        tasks={mockTasks}
        onEdit={() => {}}
        onDelete={() => {}}
      />
    );

    expect(screen.getByText('Learn React')).toBeInTheDocument();
    expect(screen.getByText('Practice React components')).toBeInTheDocument();
  });

  it('should display task status', () => {
    render(
      <TaskTable
        tasks={mockTasks}
        onEdit={() => {}}
        onDelete={() => {}}
      />
    );

    expect(screen.getByText('Pending')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });

  it('should display empty message when there are no tasks', () => {
    render(
      <TaskTable
        tasks={[]}
        onEdit={() => {}}
        onDelete={() => {}}
      />
    );

    expect(screen.getByText('No tasks found')).toBeInTheDocument();
  });

  it('should call onEdit when Edit button is clicked', async () => {
    const user = userEvent.setup();
    const handleEdit = vi.fn();

    render(
      <TaskTable
        tasks={mockTasks}
        onEdit={handleEdit}
        onDelete={() => {}}
      />
    );

    await user.click(screen.getAllByRole('button', { name: 'Edit' })[0]);

    expect(handleEdit).toHaveBeenCalledWith(mockTasks[0]);
  });

  it('should call onDelete with task ID when Delete button is clicked', async () => {
    const user = userEvent.setup();
    const handleDelete = vi.fn();

    render(
      <TaskTable
        tasks={mockTasks}
        onEdit={() => {}}
        onDelete={handleDelete}
      />
    );

    await user.click(screen.getAllByRole('button', { name: 'Delete' })[0]);

    expect(handleDelete).toHaveBeenCalledWith(1);
  });
});
