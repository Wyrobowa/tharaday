import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Rating } from './Rating.tsx';

describe('Rating', () => {
  it('is a labelled radio group of stars', () => {
    render(<Rating label="Your rating" />);
    expect(screen.getByRole('radiogroup', { name: 'Your rating' })).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(5);
    expect(screen.getByRole('radio', { name: '3 of 5' })).not.toBeChecked();
  });

  it('chooses on click', async () => {
    const onChange = vi.fn();
    render(<Rating label="Your rating" onChange={onChange} />);
    await userEvent.click(screen.getByRole('radio', { name: '4 of 5' }));
    expect(onChange).toHaveBeenCalledWith(4);
    expect(screen.getByRole('radio', { name: '4 of 5' })).toBeChecked();
  });

  it('changes with the arrow keys', async () => {
    const onChange = vi.fn();
    render(<Rating label="Your rating" defaultValue={2} onChange={onChange} />);
    await userEvent.tab();
    expect(screen.getByRole('radio', { name: '2 of 5' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(onChange).toHaveBeenLastCalledWith(3);
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(onChange).toHaveBeenLastCalledWith(1);
  });

  it('is one tab stop', async () => {
    render(
      <>
        <Rating label="Your rating" defaultValue={3} />
        <button type="button">After</button>
      </>
    );
    await userEvent.tab();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(screen.getByRole('radio', { name: '3 of 5' })).toHaveFocus();
  });

  it('follows a controlled value', async () => {
    const onChange = vi.fn();
    render(<Rating aria-label="Rating" value={2} onChange={onChange} />);
    await userEvent.click(screen.getByRole('radio', { name: '5 of 5' }));
    expect(onChange).toHaveBeenCalledWith(5);
    expect(screen.getByRole('radio', { name: '2 of 5' })).toBeChecked();
  });

  it('supports another max and custom text', () => {
    render(<Rating aria-label="Rating" max={3} getValueText={(value) => `${value} stars`} />);
    expect(screen.getAllByRole('radio')).toHaveLength(3);
    expect(screen.getByRole('radio', { name: '2 stars' })).toBeInTheDocument();
  });

  it('can be disabled', () => {
    render(<Rating aria-label="Rating" disabled />);
    screen.getAllByRole('radio').forEach((radio) => expect(radio).toBeDisabled());
  });

  it('shows a read-only score as one image', () => {
    render(<Rating readOnly value={4.5} label="Average" />);
    expect(screen.getByRole('img', { name: 'Average: 4.5 of 5' })).toBeInTheDocument();
    expect(screen.queryByRole('radio')).toBeNull();
  });

  it('names a read-only score without a label', () => {
    render(<Rating readOnly value={3} />);
    expect(screen.getByRole('img', { name: '3 of 5' })).toBeInTheDocument();
  });

  it('submits with a form', () => {
    render(
      <form aria-label="Review">
        <Rating label="Stars" name="stars" defaultValue={4} />
      </form>
    );
    const data = new FormData(screen.getByRole('form', { name: 'Review' }) as HTMLFormElement);
    expect(data.get('stars')).toBe('4');
  });
});
