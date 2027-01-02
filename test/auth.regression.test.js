import test from 'node:test';
import assert from 'node:assert/strict';
import Storage from '../js/storage.js';

class MemoryLocalStorage {
  constructor() {
    this.store = {};
  }
  getItem(key) {
    return Object.prototype.hasOwnProperty.call(this.store, key) ? this.store[key] : null;
  }
  setItem(key, value) {
    this.store[key] = String(value);
  }
  removeItem(key) {
    delete this.store[key];
  }
}

globalThis.localStorage = new MemoryLocalStorage();

const PASSWORD = 'smart123';

test('registration stores a normalized lowercase email for the same account login path', () => {
  Storage.remove(Storage.KEYS.USERS);

  const user = {
    id: 'u1',
    name: 'John Doe',
    email: 'John@Example.COM',
    password: btoa(PASSWORD)
  };

  Storage.saveUser(user);

  const saved = Storage.getUsers();
  assert.equal(saved.length, 1);
  assert.equal(saved[0].email, 'john@example.com');
  assert.equal(saved[0].password, btoa(PASSWORD));
});

test('login credential lookup is case-insensitive for the stored email', () => {
  Storage.remove(Storage.KEYS.USERS);

  Storage.saveUser({
    id: 'u2',
    name: 'Jane Doe',
    email: 'JANE@EXAMPLE.COM',
    password: btoa(PASSWORD)
  });

  const users = Storage.getUsers();
  const found = users.find(u => u.email.trim().toLowerCase() === 'jane@example.com' && u.password === btoa(PASSWORD));

  assert.ok(found);
});

test('logout clears both the current user and active auth session', () => {
  Storage.setCurrentUser({ id: 'guest', guest: true });
  localStorage.setItem(Storage.KEYS.SESSION, JSON.stringify({ userId: 'guest', guest: true }));

  Storage.logout();

  assert.equal(Storage.getCurrentUser(), null);
  assert.equal(localStorage.getItem(Storage.KEYS.SESSION), null);
});

test('local password recovery updates modern and legacy account hashes', () => {
  Storage.remove(Storage.KEYS.USERS);
  localStorage.setItem('stm_users', JSON.stringify([
    { id: 'u3', email: 'reset@example.com', passwordHash: 'old-modern-hash' }
  ]));
  Storage.set(Storage.KEYS.USERS, [
    { id: 'u3', email: 'reset@example.com', password: 'old-legacy-hash' }
  ]);

  assert.equal(Storage.updateAccountPasswordHash(' RESET@example.com ', 'new-password-hash'), true);
  assert.equal(JSON.parse(localStorage.getItem('stm_users'))[0].passwordHash, 'new-password-hash');
  assert.equal(Storage.getUsers()[0].password, 'new-password-hash');
});

test('local password recovery does not create accounts for unknown emails', () => {
  Storage.remove(Storage.KEYS.USERS);
  localStorage.removeItem('stm_users');

  assert.equal(Storage.updateAccountPasswordHash('missing@example.com', 'new-password-hash'), false);
});
