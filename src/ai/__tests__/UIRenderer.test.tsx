import { render, screen, fireEvent } from '@testing-library/react';
import { UIRenderer } from '../UIRenderer';
import { examples } from '../examples';

describe('UIRenderer', () => {
  it('renders the Tab Root example with its slot content', () => {
    render(<UIRenderer tree={examples.homeExample} />);
    expect(screen.getByText('Hi Orion!')).toBeTruthy();
    expect(screen.getByText('How are you today?')).toBeTruthy();
    expect(screen.getByText('Play with shapes')).toBeTruthy();
    expect(document.querySelector('[data-slot="Sections"]')).toBeTruthy();
  });

  it('reports interactions through onAction', () => {
    const onAction = vi.fn();
    render(<UIRenderer tree={examples.quizExample} onAction={onAction} />);
    fireEvent.click(screen.getByRole('button', { name: /check/i }));
    expect(onAction).toHaveBeenCalledWith({ region: 'cta', action: 'primary', value: undefined });
  });

  it('shows a friendly fallback instead of an invalid screen', () => {
    const onValidate = vi.fn();
    render(<UIRenderer tree={{ template: 'Chat', slots: {} }} onValidate={onValidate} />);
    expect(screen.getByText(/mixed up/i)).toBeTruthy();
    expect(onValidate.mock.calls[0][0].valid).toBe(false);
  });

  it.each(Object.entries(examples))('renders %s without crashing', (_, tree) => {
    const { container } = render(<UIRenderer tree={tree} />);
    expect(container.querySelector('.dd-screen')).toBeTruthy();
  });
});
