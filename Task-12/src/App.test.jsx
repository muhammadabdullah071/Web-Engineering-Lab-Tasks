import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App.jsx';

function renderApp(initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
});

describe('Northstar storefront', () => {
  it('renders sample product names and prices', () => {
    renderApp();

    expect(screen.getByRole('heading', { name: 'Arc Table Lamp' })).toBeInTheDocument();
    expect(screen.getByText('$129.00')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Everyday Canvas Tote' })).toBeInTheDocument();
    expect(screen.getByText('$38.00')).toBeInTheDocument();
  });

  it('filters the product list by the search input', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.type(screen.getByRole('searchbox', { name: 'Search products' }), 'linen');

    expect(screen.getByRole('heading', { name: 'Soft Linen Throw' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Arc Table Lamp' })).not.toBeInTheDocument();
    expect(screen.getByText('1 object')).toBeInTheDocument();
  });

  it('adds products to the bag and increments quantity on repeated adds', async () => {
    const user = userEvent.setup();
    renderApp();
    const lampCard = screen.getByRole('heading', { name: 'Arc Table Lamp' }).closest('article');

    await user.click(within(lampCard).getByRole('button', { name: 'Add to bag' }));
    await user.click(within(lampCard).getByRole('button', { name: 'Added to bag ✓' }));

    expect(screen.getByRole('link', { name: 'Cart, 2 items' })).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem('northstar-cart'))[0].quantity).toBe(2);
  });

  it('redirects protected cart routes to login and returns after sign-in', async () => {
    const user = userEvent.setup();
    renderApp('/cart');

    expect(await screen.findByRole('heading', { name: /good to see/i })).toBeInTheDocument();
    await user.type(screen.getByLabelText('Email address'), 'shopper@example.com');
    await user.type(screen.getByLabelText('Password'), 'demo-password');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(await screen.findByRole('heading', { name: /a few good things/i })).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem('northstar-session')).user.email).toBe('shopper@example.com');
  });

  it('places a mock order and empties the cart', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(
      'northstar-session',
      JSON.stringify({ token: 'mock-token', user: { email: 'shopper@example.com' } }),
    );
    window.localStorage.setItem(
      'northstar-cart',
      JSON.stringify([{ id: 'arc-lamp', name: 'Arc Table Lamp', category: 'Lighting', price: 129, quantity: 1, image: '' }]),
    );
    renderApp('/checkout');

    const checkoutItem = screen.getByRole('heading', { name: 'Arc Table Lamp' }).closest('.checkout-item');
    expect(within(checkoutItem).getByText('$129.00')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /place order/i }));

    expect(await screen.findByRole('status')).toHaveTextContent('Order placed successfully');
    expect(JSON.parse(window.localStorage.getItem('northstar-cart'))).toEqual([]);
    expect(JSON.parse(window.localStorage.getItem('northstar-orders'))).toHaveLength(1);
  });
});
