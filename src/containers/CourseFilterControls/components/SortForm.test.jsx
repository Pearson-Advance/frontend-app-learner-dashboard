import { render, screen } from '@testing-library/react';
import { IntlProvider } from '@edx/frontend-platform/i18n';
import { formatMessage } from 'testUtils';

import { SortKeys } from 'data/constants/app';
import SortForm from './SortForm';
import messages from '../messages';

describe('SortForm', () => {
  const props = {
    handleSortChange: jest.fn().mockName('handleSortChange'),
    sortBy: SortKeys.enrolled,
  };
  afterEach(() => {
    window.history.replaceState({}, '', '/');
  });
  it('shows the active prerequisite mode instead of controls that would override it', () => {
    window.history.replaceState({}, '', '?sort=prerequisites');

    render(<IntlProvider locale="en"><SortForm {...props} /></IntlProvider>);

    expect(screen.getByText(formatMessage(messages.sortPrerequisites))).toBeInTheDocument();
    expect(screen.queryByRole('radio')).not.toBeInTheDocument();
  });
  it('renders heading', () => {
    render(<IntlProvider locale="en"><SortForm {...props} /></IntlProvider>);
    const heading = screen.getByText(formatMessage(messages.sort));
    expect(heading).toBeInTheDocument();
  });
  it('renders radio enrolled', () => {
    render(<IntlProvider locale="en"><SortForm {...props} /></IntlProvider>);
    const enrolled = screen.getByRole('radio', { name: formatMessage(messages.sortLastEnrolled) });
    expect(enrolled).toBeInTheDocument();
  });
  it('renders radio title', () => {
    render(<IntlProvider locale="en"><SortForm {...props} /></IntlProvider>);
    const title = screen.getByRole('radio', { name: formatMessage(messages.sortTitle) });
    expect(title).toBeInTheDocument();
  });
});
