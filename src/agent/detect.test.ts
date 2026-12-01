import assert from 'node:assert/strict';
import { test } from 'node:test';
import { detectLogin, parseLoginStatus } from './detect.ts';

test('parseLoginStatus: reads loggedIn, and treats anything unreadable as unknown rather than logged out', () => {
  assert.equal(parseLoginStatus('{"loggedIn": true, "authMethod": "claude.ai"}'), true);
  assert.equal(parseLoginStatus('{"loggedIn": false, "authMethod": "none"}'), false);
  assert.equal(parseLoginStatus('Not logged in'), null);
  assert.equal(parseLoginStatus('{"authMethod": "none"}'), null);
  assert.equal(parseLoginStatus(''), null);
});

test('detectLogin: no CLI or a missing binary means unknown', async () => {
  assert.equal(await detectLogin(null), null);
  assert.equal(await detectLogin('/nonexistent/claude-for-test'), null);
});
