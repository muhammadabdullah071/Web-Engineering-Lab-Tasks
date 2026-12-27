import { afterEach, describe, expect, it, vi } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import userReducer, {
  addUser,
  fetchUsers,
  selectAllUsers,
} from './userSlice.js';

function makeStore() {
  return configureStore({ reducer: { users: userReducer } });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('userSlice', () => {
  it('adds users synchronously and exposes them through the selector', () => {
    const store = makeStore();
    const user = { id: 1, name: 'Alex Morgan', email: 'alex@example.com' };

    store.dispatch(addUser(user));

    expect(selectAllUsers(store.getState())).toEqual([user]);
    expect(store.getState().users.loading).toBe(false);
  });

  it('loads users and updates the async status', async () => {
    const users = [{ id: 1, name: 'Leanne Graham' }];
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(users),
    }));
    const store = makeStore();

    const request = store.dispatch(fetchUsers());
    expect(store.getState().users.loading).toBe(true);
    await request;

    expect(selectAllUsers(store.getState())).toEqual(users);
    expect(store.getState().users.loading).toBe(false);
    expect(store.getState().users.error).toBeNull();
  });

  it('stores a readable error when the request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      status: 503,
    }));
    const store = makeStore();

    await store.dispatch(fetchUsers());

    expect(store.getState().users.loading).toBe(false);
    expect(store.getState().users.error).toBe('Unable to load users (503).');
  });

  it('keeps a user added while the initial request is pending', async () => {
    const users = [{ id: 1, name: 'Leanne Graham' }];
    let resolveResponse;
    vi.stubGlobal('fetch', vi.fn(() => new Promise((resolve) => {
      resolveResponse = resolve;
    })));
    const store = makeStore();

    const request = store.dispatch(fetchUsers());
    const localUser = { id: 'local-1', name: 'Alex Morgan' };
    store.dispatch(addUser(localUser));
    resolveResponse({
      ok: true,
      json: vi.fn().mockResolvedValue(users),
    });
    await request;

    expect(selectAllUsers(store.getState())).toEqual([...users, localUser]);
  });

  it('does not display a fetch error after users have loaded', async () => {
    const users = [{ id: 1, name: 'Leanne Graham', company: { name: 'Example Inc.' } }];
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(users),
    }));
    const store = makeStore();

    await store.dispatch(fetchUsers());
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Failed to fetch')));
    await store.dispatch(fetchUsers());

    expect(store.getState().users.users).toEqual(users);
    expect(store.getState().users.error).toBeNull();
  });
});
