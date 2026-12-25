import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Dropdown } from './Dropdown.tsx';

// jsdom doesn't implement scrollIntoView
Element.prototype.scrollIntoView = vi.fn();

const options = [
  { value: 'a', label: 'Apple' },
  { value: 'b', label: 'Banana' },
  { value: 'c', label: 'Cherry', disabled: true },
];

describe('Dropdown', () => {
  it('renders the trigger button', () => {
    render(<Dropdown options={options} />);
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('shows placeholder when no value is selected', () => {
    render(<Dropdown options={options} placeholder="Pick a fruit" />);
    expect(screen.getByRole('combobox')).toHaveTextContent('Pick a fruit');
  });

  it('renders label and links it to the trigger', () => {
    render(<Dropdown options={options} label="Fruit" />);
    expect(screen.getByLabelText('Fruit')).toBeInTheDocument();
  });

  it('is closed by default', () => {
    render(<Dropdown options={options} />);
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('opens listbox on click', async () => {
    render(<Dropdown options={options} />);
    await userEvent.click(screen.getByRole('combobox'));
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-expanded', 'true');
  });

  it('shows all options when open', async () => {
    render(<Dropdown options={options} />);
    await userEvent.click(screen.getByRole('combobox'));
    expect(screen.getAllByRole('option')).toHaveLength(3);
  });

  it('selects an option on click and closes', async () => {
    render(<Dropdown options={options} />);
    await userEvent.click(screen.getByRole('combobox'));
    await userEvent.click(screen.getByRole('option', { name: 'Banana' }));
    expect(screen.getByRole('combobox')).toHaveTextContent('Banana');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('calls onChange when an option is selected', async () => {
    const onChange = vi.fn();
    render(<Dropdown options={options} onChange={onChange} />);
    await userEvent.click(screen.getByRole('combobox'));
    await userEvent.click(screen.getByRole('option', { name: 'Apple' }));
    expect(onChange).toHaveBeenCalledWith('a');
  });

  it('does not select a disabled option', async () => {
    const onChange = vi.fn();
    render(<Dropdown options={options} onChange={onChange} />);
    await userEvent.click(screen.getByRole('combobox'));
    await userEvent.click(screen.getByRole('option', { name: 'Cherry' }));
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole('combobox')).not.toHaveTextContent('Cherry');
  });

  it('closes on Escape key', async () => {
    render(<Dropdown options={options} />);
    await userEvent.click(screen.getByRole('combobox'));
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('opens and navigates with ArrowDown', async () => {
    render(<Dropdown options={options} />);
    screen.getByRole('combobox').focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('is disabled when disabled prop is set', () => {
    render(<Dropdown options={options} disabled />);
    expect(screen.getByRole('combobox')).toBeDisabled();
  });

  it('renders helper text', () => {
    render(<Dropdown options={options} helperText="Choose one" />);
    expect(screen.getByText('Choose one')).toBeInTheDocument();
  });

  it('sets aria-invalid when error is true', () => {
    render(<Dropdown options={options} error />);
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid');
  });

  it('renders option icons when provided', async () => {
    const optionsWithIcons = [
      { value: 'a', label: 'Apple', icon: <span data-testid="icon-a">🍎</span> },
    ];
    render(<Dropdown options={optionsWithIcons} />);
    await userEvent.click(screen.getByRole('combobox'));
    expect(screen.getByTestId('icon-a')).toBeInTheDocument();
  });

  it('highlights the first enabled option on ArrowDown when nothing is selected', async () => {
    render(<Dropdown options={options} label="Fruit" />);
    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown}');
    const trigger = screen.getByRole('combobox', { name: 'Fruit' });
    expect(trigger).toHaveAttribute(
      'aria-activedescendant',
      screen.getByRole('option', { name: 'Apple' }).id
    );
  });

  describe('searchable', () => {
    const fruits = [
      { value: 'apple', label: 'Apple' },
      { value: 'apricot', label: 'Apricot' },
      { value: 'banana', label: 'Banana' },
      { value: 'cherry', label: 'Cherry', disabled: true },
    ];

    it('renders an editable combobox', () => {
      render(<Dropdown options={fruits} label="Fruit" searchable />);
      const box = screen.getByRole('combobox', { name: 'Fruit' });
      expect(box).toHaveAttribute('aria-autocomplete', 'list');
      expect(box).toHaveAttribute('aria-expanded', 'false');
    });

    it('filters options as you type', async () => {
      render(<Dropdown options={fruits} label="Fruit" searchable />);
      await userEvent.type(screen.getByRole('combobox', { name: 'Fruit' }), 'ap');
      expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual([
        'Apple',
        'Apricot',
      ]);
    });

    it('selects the highlighted match with Enter', async () => {
      const onChange = vi.fn();
      render(<Dropdown options={fruits} label="Fruit" searchable onChange={onChange} />);
      const box = screen.getByRole('combobox', { name: 'Fruit' });
      await userEvent.type(box, 'apr{Enter}');
      expect(onChange).toHaveBeenCalledWith('apricot');
      expect(box).toHaveValue('Apricot');
      expect(box).toHaveAttribute('aria-expanded', 'false');
      expect(box).toHaveFocus();
    });

    it('moves through matches with the arrow keys', async () => {
      const onChange = vi.fn();
      render(<Dropdown options={fruits} label="Fruit" searchable onChange={onChange} />);
      await userEvent.type(screen.getByRole('combobox', { name: 'Fruit' }), 'a');
      await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
      expect(onChange).toHaveBeenCalledWith('banana');
    });

    it('lets spaces be typed', async () => {
      render(
        <Dropdown options={[{ value: 'gs', label: 'Granny Smith' }]} label="Fruit" searchable />
      );
      await userEvent.type(screen.getByRole('combobox', { name: 'Fruit' }), 'granny s');
      expect(screen.getByRole('option', { name: 'Granny Smith' })).toBeInTheDocument();
    });

    it('says when nothing matches', async () => {
      render(<Dropdown options={fruits} label="Fruit" searchable noResultsText="No fruit" />);
      await userEvent.type(screen.getByRole('combobox', { name: 'Fruit' }), 'kiwi');
      expect(screen.queryByRole('option')).toBeNull();
      expect(screen.getByRole('status')).toHaveTextContent('No fruit');
    });

    it('closes on Escape and shows the selection again', async () => {
      render(<Dropdown options={fruits} label="Fruit" searchable defaultValue="banana" />);
      const box = screen.getByRole('combobox', { name: 'Fruit' });
      expect(box).toHaveValue('Banana');
      await userEvent.type(box, 'ap');
      await userEvent.keyboard('{Escape}');
      expect(box).toHaveAttribute('aria-expanded', 'false');
      expect(box).toHaveValue('Banana');
    });

    it('closes on Tab and moves focus on', async () => {
      render(
        <>
          <Dropdown options={fruits} label="Fruit" searchable />
          <button type="button">Next</button>
        </>
      );
      await userEvent.type(screen.getByRole('combobox', { name: 'Fruit' }), 'a');
      await userEvent.tab();
      expect(screen.getByRole('button', { name: 'Next' })).toHaveFocus();
      expect(screen.queryByRole('listbox')).toBeNull();
    });

    it('skips disabled matches', async () => {
      const onChange = vi.fn();
      render(<Dropdown options={fruits} label="Fruit" searchable onChange={onChange} />);
      await userEvent.type(screen.getByRole('combobox', { name: 'Fruit' }), 'cherry{Enter}');
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe('multiple', () => {
    it('marks the listbox as multi-select', async () => {
      render(<Dropdown options={options} label="Fruit" multiple />);
      await userEvent.click(screen.getByRole('combobox', { name: 'Fruit' }));
      expect(screen.getByRole('listbox')).toHaveAttribute('aria-multiselectable', 'true');
    });

    it('toggles options and stays open', async () => {
      const onChange = vi.fn();
      render(<Dropdown options={options} label="Fruit" multiple onChange={onChange} />);
      await userEvent.click(screen.getByRole('combobox', { name: 'Fruit' }));
      await userEvent.click(screen.getByRole('option', { name: 'Apple' }));
      await userEvent.click(screen.getByRole('option', { name: 'Banana' }));
      expect(onChange).toHaveBeenLastCalledWith(['a', 'b']);
      expect(screen.getByRole('option', { name: 'Apple' })).toHaveAttribute(
        'aria-selected',
        'true'
      );
      await userEvent.click(screen.getByRole('option', { name: 'Apple' }));
      expect(onChange).toHaveBeenLastCalledWith(['b']);
      expect(screen.getByRole('listbox')).toBeInTheDocument();
    });

    it('shows the selected labels on the trigger', async () => {
      render(<Dropdown options={options} label="Fruit" multiple defaultValue={['a', 'b']} />);
      expect(screen.getByRole('combobox', { name: 'Fruit' })).toHaveTextContent('Apple, Banana');
    });

    it('toggles with Space from the keyboard', async () => {
      const onChange = vi.fn();
      render(<Dropdown options={options} label="Fruit" multiple onChange={onChange} />);
      await userEvent.tab();
      await userEvent.keyboard('{ArrowDown}{ArrowDown} ');
      expect(onChange).toHaveBeenLastCalledWith(['b']);
    });

    it('follows a controlled value', async () => {
      const onChange = vi.fn();
      render(
        <Dropdown options={options} label="Fruit" multiple value={['b']} onChange={onChange} />
      );
      await userEvent.click(screen.getByRole('combobox', { name: 'Fruit' }));
      await userEvent.click(screen.getByRole('option', { name: 'Apple' }));
      expect(onChange).toHaveBeenLastCalledWith(['b', 'a']);
      expect(screen.getByRole('option', { name: 'Apple' })).toHaveAttribute(
        'aria-selected',
        'false'
      );
    });

    it('combines with search', async () => {
      const onChange = vi.fn();
      render(<Dropdown options={options} label="Fruit" multiple searchable onChange={onChange} />);
      const box = screen.getByRole('combobox', { name: 'Fruit' });
      await userEvent.type(box, 'ban{Enter}');
      expect(onChange).toHaveBeenLastCalledWith(['b']);
      expect(box).toHaveAttribute('aria-expanded', 'true');
    });
  });

  it('is named by aria-label, or by the placeholder without one', async () => {
    const { rerender } = render(<Dropdown options={options} placeholder="Pick a fruit" />);
    expect(screen.getByRole('combobox', { name: 'Pick a fruit' })).toBeInTheDocument();
    rerender(<Dropdown options={options} aria-label="Fruit" />);
    await userEvent.click(screen.getByRole('combobox', { name: 'Fruit' }));
    expect(screen.getByRole('listbox', { name: 'Fruit' })).toBeInTheDocument();
  });

  it('jumps to an option by its first letter', async () => {
    const onChange = vi.fn();
    render(<Dropdown options={options} label="Fruit" onChange={onChange} />);
    await userEvent.tab();
    await userEvent.keyboard('b{Enter}');
    expect(onChange).toHaveBeenCalledWith('b');
  });
});
