import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { AppLayout } from './AppLayout.tsx';

describe('AppLayout', () => {
  it('starts with a link that skips to the main content', async () => {
    render(<AppLayout header={<button type="button">Menu</button>}>Page</AppLayout>);
    await userEvent.tab();
    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('main')).toHaveFocus();
  });
});
