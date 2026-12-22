import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { FileUpload } from './FileUpload.tsx';

const makeFile = (name: string, size = 1000, type = 'application/pdf') =>
  new File(['x'.repeat(size)], name, { type });

const input = () => screen.getByLabelText<HTMLInputElement>('Attachments', { selector: 'input' });

describe('FileUpload', () => {
  it('names the choose button after the field', () => {
    render(<FileUpload label="Attachments" />);
    expect(screen.getByRole('button', { name: 'Choose file Attachments' })).toBeInTheDocument();
  });

  it('says files for multiple', () => {
    render(<FileUpload label="Attachments" multiple />);
    expect(screen.getByRole('button', { name: 'Choose files Attachments' })).toBeInTheDocument();
  });

  it('opens the native picker from the button', async () => {
    render(<FileUpload label="Attachments" />);
    const click = vi.spyOn(input(), 'click');
    await userEvent.click(screen.getByRole('button', { name: /Choose file/ }));
    expect(click).toHaveBeenCalledOnce();
  });

  it('lists a chosen file with its size', async () => {
    const onChange = vi.fn();
    render(<FileUpload label="Attachments" onChange={onChange} />);
    const file = makeFile('report.pdf', 2048);
    await userEvent.upload(input(), file);
    expect(onChange).toHaveBeenCalledWith([file]);
    const list = screen.getByRole('list', { name: 'Attachments: chosen files' });
    expect(list).toHaveTextContent('report.pdf');
    expect(list).toHaveTextContent('2 KB');
  });

  it('replaces the file when not multiple', async () => {
    render(<FileUpload label="Attachments" />);
    await userEvent.upload(input(), makeFile('a.pdf'));
    await userEvent.upload(input(), makeFile('b.pdf'));
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByRole('listitem')).toHaveTextContent('b.pdf');
  });

  it('adds files when multiple', async () => {
    const onChange = vi.fn();
    render(<FileUpload label="Attachments" multiple onChange={onChange} />);
    await userEvent.upload(input(), [makeFile('a.pdf'), makeFile('b.pdf')]);
    await userEvent.upload(input(), makeFile('c.pdf'));
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(onChange).toHaveBeenLastCalledWith([
      expect.objectContaining({ name: 'a.pdf' }),
      expect.objectContaining({ name: 'b.pdf' }),
      expect.objectContaining({ name: 'c.pdf' }),
    ]);
  });

  it('removes a file and returns focus to the choose button', async () => {
    const onChange = vi.fn();
    render(
      <FileUpload
        label="Attachments"
        multiple
        defaultFiles={[makeFile('a.pdf'), makeFile('b.pdf')]}
        onChange={onChange}
      />
    );
    await userEvent.click(screen.getByRole('button', { name: 'Remove a.pdf' }));
    expect(onChange).toHaveBeenCalledWith([expect.objectContaining({ name: 'b.pdf' })]);
    expect(screen.queryByText('a.pdf')).toBeNull();
    expect(screen.getByRole('button', { name: /Choose files/ })).toHaveFocus();
  });

  it('rejects files of the wrong type and says why', async () => {
    const onReject = vi.fn();
    render(<FileUpload label="Attachments" accept=".pdf,image/*" onReject={onReject} />);
    const bad = makeFile('notes.txt', 10, 'text/plain');
    // applyAccept: false lets the wrong file through, as dropping would.
    await userEvent.setup({ applyAccept: false }).upload(input(), bad);
    expect(onReject).toHaveBeenCalledWith([{ file: bad, reason: 'type' }]);
    expect(screen.getByRole('alert')).toHaveTextContent('notes.txt is not an accepted file type.');
    expect(screen.queryByRole('list')).toBeNull();
  });

  it('accepts by extension and by MIME wildcard', async () => {
    render(<FileUpload label="Attachments" accept=".pdf,image/*" multiple />);
    await userEvent
      .setup({ applyAccept: false })
      .upload(input(), [makeFile('a.PDF', 10, ''), makeFile('b.png', 10, 'image/png')]);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('rejects files over maxSize', async () => {
    render(<FileUpload label="Attachments" maxSize={1024 * 1024} />);
    await userEvent.upload(input(), makeFile('big.pdf', 2 * 1024 * 1024));
    expect(screen.getByRole('alert')).toHaveTextContent('big.pdf is larger than 1 MB.');
  });

  it('rejects files past maxFiles', async () => {
    const onReject = vi.fn();
    render(<FileUpload label="Attachments" multiple maxFiles={2} onReject={onReject} />);
    await userEvent.upload(input(), [makeFile('a.pdf'), makeFile('b.pdf'), makeFile('c.pdf')]);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(onReject).toHaveBeenCalledWith([
      { file: expect.objectContaining({ name: 'c.pdf' }), reason: 'count' },
    ]);
  });

  it('describes the button with the rejection message', async () => {
    render(<FileUpload label="Attachments" helperText="PDF, up to 1 MB" maxSize={1024 * 1024} />);
    const button = screen.getByRole('button', { name: /Choose file/ });
    expect(button).toHaveAccessibleDescription('PDF, up to 1 MB');
    await userEvent.upload(input(), makeFile('big.pdf', 2 * 1024 * 1024));
    expect(button).toHaveAccessibleDescription('PDF, up to 1 MB big.pdf is larger than 1 MB.');
  });

  it('adds dropped files and shows the drag state', () => {
    const onChange = vi.fn();
    render(<FileUpload label="Attachments" onChange={onChange} />);
    const zone = screen.getByText('Drop a file here or').parentElement as HTMLElement;
    const file = makeFile('dropped.pdf');
    fireEvent.dragEnter(zone, { dataTransfer: { files: [file] } });
    expect(zone).toHaveAttribute('data-state', 'dragging');
    fireEvent.drop(zone, { dataTransfer: { files: [file] } });
    expect(zone).toHaveAttribute('data-state', 'idle');
    expect(onChange).toHaveBeenCalledWith([file]);
  });

  it('ignores everything when disabled', () => {
    const onChange = vi.fn();
    render(<FileUpload label="Attachments" disabled onChange={onChange} />);
    expect(screen.getByRole('button', { name: /Choose file/ })).toBeDisabled();
    const zone = screen.getByText('Drop a file here or').parentElement as HTMLElement;
    fireEvent.drop(zone, { dataTransfer: { files: [makeFile('a.pdf')] } });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('follows controlled files', async () => {
    const onChange = vi.fn();
    render(<FileUpload label="Attachments" files={[makeFile('kept.pdf')]} onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: 'Remove kept.pdf' }));
    expect(onChange).toHaveBeenCalledWith([]);
    expect(screen.getByText('kept.pdf')).toBeInTheDocument();
  });

  it('is reachable with Tab, and so are the remove buttons', async () => {
    render(<FileUpload label="Attachments" defaultFiles={[makeFile('a.pdf')]} />);
    await userEvent.tab();
    expect(screen.getByRole('button', { name: /Choose file/ })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Remove a.pdf' })).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(screen.getByRole('button', { name: /Choose file/ })).toHaveFocus();
  });
});
