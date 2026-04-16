import { test, expect } from '@playwright/test';
import { loginPage } from './login';

test('Sign in button', async ({ page }) => {
  const login = new loginPage(page);
  await login.url();
  await login.login('admin@lguids.com.ph', 'lguidsdev2026');

  
});

