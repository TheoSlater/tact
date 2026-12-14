import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Tabs } from './Tabs.js';

function Example() {
  return (
    <Tabs.Root defaultValue="one">
      <Tabs.List>
        <Tabs.Tab value="one">One</Tabs.Tab>
        <Tabs.Tab value="two">Two</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="one">First panel</Tabs.Panel>
      <Tabs.Panel value="two">Second panel</Tabs.Panel>
    </Tabs.Root>
  );
}

describe('Tabs', () => {
  it('shows the panel for the selected tab', () => {
    render(<Example />);
    expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('First panel')).toBeInTheDocument();
  });

  it('switches panels when another tab is clicked', () => {
    render(<Example />);
    fireEvent.click(screen.getByRole('tab', { name: 'Two' }));
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('data-active');
    expect(screen.getByText('Second panel')).toBeInTheDocument();
  });

  it('applies tact classes to each part', () => {
    render(<Example />);
    expect(screen.getByRole('tablist')).toHaveClass('tact-tabs-list');
    expect(screen.getByRole('tab', { name: 'One' })).toHaveClass('tact-tab');
  });
});
