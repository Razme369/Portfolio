
import { test, expect } from '@playwright/test';

test('user can navigate to Contact and submit the contact form', async ({ page }) => {

  // Simulate a successful backend response
  await page.route('**/api/contacts/submit', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        message: 'Message submitted successfully'
      }),
    });
  });

  // Open the Home page
  await page.goto('/');

  // Verify the Home page heading
  await expect(
    page.getByRole('heading', { name: "Hi, I'm Mohammed Rasmil" })
  ).toBeVisible();

  // Navigate to Contact
  await page.getByRole('link', { name: 'Get In Touch' }).click();

  // Verify Contact page
  await expect(
    page.getByRole('heading', { name: "Let's Connect" })
  ).toBeVisible();

  // Fill in the contact form
  await page.getByLabel('First Name').fill('Test');
  await page.getByLabel('Last Name').fill('User');
  await page.getByLabel('Contact Number').fill('4165551234');
  await page.getByLabel('Email Address').fill('test@example.com');
  await page.getByLabel('Message').fill('This is a Playwright E2E test.');

  // Submit the form
  await page.getByRole('button', { name: 'Submit Message' }).click();

  // Verify successful submission
  await expect(
    page.getByRole('status')
  ).toContainText('Your message has been submitted successfully.');

});

