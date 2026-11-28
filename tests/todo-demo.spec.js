import { test, expect } from '@playwright/test';

test('test @sanity', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
  await page.getByTestId('text-input').click();
  await page.locator('html').click();
  await page.locator('html').click();
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('buygroceries');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('go to the gym ');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('go swimming');
  await page.getByTestId('text-input').press('Enter');
  await page.getByRole('listitem').filter({ hasText: 'buygroceries' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('listitem').filter({ hasText: 'go swimming' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByRole('link', { name: 'Completed' }).click();
  await page.getByRole('button', { name: 'Clear completed' }).click();
  await page.getByRole('link', { name: 'Active' }).click();
  await expect(page.getByTestId('todo-item-label')).toBeVisible();
  await expect(page.getByTestId('todo-item-label')).toContainText('go to the gym');
  await expect(page.locator('.todo-item-li')).toHaveCount(0);
});