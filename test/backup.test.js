import test from 'node:test';
import assert from 'node:assert/strict';
import { createLocalBackup } from '../js/backup.js';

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
  clear() {
    this.store = {};
  }
}

globalThis.localStorage = new MemoryLocalStorage();

test('local backup exports workspace data and safe account profiles but no credentials or sessions', () => {
  localStorage.clear();
  localStorage.setItem('smarttask_users', JSON.stringify([{
    id: 'user-1',
    name: 'A User',
    email: 'a@example.com',
    role: 'Designer',
    password: 'secret-hash'
  }]));
  localStorage.setItem('stm_users', JSON.stringify([{
    id: 'user-1',
    name: 'A User',
    email: 'a@example.com',
    passwordHash: 'secret-hash'
  }]));
  localStorage.setItem('smarttask_tasks', JSON.stringify([{ id: 'task-1', userId: 'user-1' }]));
  localStorage.setItem('smarttask_current_user', JSON.stringify({ id: 'user-1' }));
  localStorage.setItem('stm_session', JSON.stringify({ userId: 'user-1', token: 'private-session' }));

  const backup = createLocalBackup();

  assert.equal(backup.format, 'smarttask-local-backup');
  assert.equal(backup.workspace.tasks[0].id, 'task-1');
  assert.deepEqual(backup.accounts, [{
    id: 'user-1',
    name: 'A User',
    email: 'a@example.com',
    role: 'Designer'
  }]);
  assert.equal(JSON.stringify(backup).includes('secret-hash'), false);
  assert.equal(JSON.stringify(backup).includes('private-session'), false);
  assert.equal(JSON.stringify(backup).includes('smarttask_current_user'), false);
});

test('local backup reports malformed workspace data instead of silently omitting it', () => {
  localStorage.clear();
  localStorage.setItem('smarttask_tasks', '{invalid');

  assert.throws(() => createLocalBackup(), SyntaxError);
});
