const { device, expect, element, by, waitFor } = require('detox');

describe('MyApp E2E Tests', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  describe('Home Screen', () => {
    it('should display home screen correctly', async () => {
      await expect(element(by.id('home-screen'))).toBeVisible();
      await expect(element(by.id('home-title'))).toHaveText('Welcome to MyApp');
      await expect(element(by.id('home-search-input'))).toBeVisible();
      await expect(element(by.id('home-login-button'))).toBeVisible();
    });

    it('should allow typing in search input', async () => {
      await element(by.id('home-search-input')).typeText('test search');
      await expect(element(by.id('home-search-input'))).toHaveText('test search');
    });

    it('should navigate to login screen when login button is tapped', async () => {
      await element(by.id('home-login-button')).tap();
      await expect(element(by.id('login-screen'))).toBeVisible();
      await expect(element(by.id('login-title'))).toHaveText('Login');
    });

    it('should navigate to register screen when register button is tapped', async () => {
      await element(by.id('home-register-button')).tap();
      await expect(element(by.id('register-screen'))).toBeVisible();
      await expect(element(by.id('register-title'))).toHaveText('Register');
    });

    it('should navigate to API GET screen', async () => {
      await element(by.id('home-api-get-button')).tap();
      await expect(element(by.id('api-get-screen'))).toBeVisible();
      await expect(element(by.id('api-get-title'))).toHaveText('API GET Example');
    });
  });

  describe('Login Screen Flow', () => {
    beforeEach(async () => {
      await element(by.id('home-login-button')).tap();
      await waitFor(element(by.id('login-screen'))).toBeVisible().withTimeout(2000);
    });

    it('should display login form correctly', async () => {
      await expect(element(by.id('login-email-input'))).toBeVisible();
      await expect(element(by.id('login-password-input'))).toBeVisible();
      await expect(element(by.id('login-submit-button'))).toBeVisible();
    });

    it('should allow typing in login inputs', async () => {
      await element(by.id('login-email-input')).typeText('test@example.com');
      await element(by.id('login-password-input')).typeText('password123');
      
      await expect(element(by.id('login-email-input'))).toHaveText('test@example.com');
      await expect(element(by.id('login-password-input'))).toHaveText('password123');
    });

    it('should navigate to profile after successful login', async () => {
      await element(by.id('login-email-input')).typeText('test@example.com');
      await element(by.id('login-password-input')).typeText('password123');
      await element(by.id('login-submit-button')).tap();
      
      // Wait for alert and tap OK
      await waitFor(element(by.text('OK'))).toBeVisible().withTimeout(3000);
      await element(by.text('OK')).tap();
      
      await expect(element(by.id('profile-screen'))).toBeVisible();
    });

    it('should navigate to register from login', async () => {
      await element(by.id('login-register-link')).tap();
      await expect(element(by.id('register-screen'))).toBeVisible();
    });
  });

  describe('Register Screen Flow', () => {
    beforeEach(async () => {
      await element(by.id('home-register-button')).tap();
      await waitFor(element(by.id('register-screen'))).toBeVisible().withTimeout(2000);
    });

    it('should display register form correctly', async () => {
      await expect(element(by.id('register-name-input'))).toBeVisible();
      await expect(element(by.id('register-email-input'))).toBeVisible();
      await expect(element(by.id('register-password-input'))).toBeVisible();
      await expect(element(by.id('register-confirm-password-input'))).toBeVisible();
    });

    it('should allow typing in all register inputs', async () => {
      await element(by.id('register-name-input')).typeText('John Doe');
      await element(by.id('register-email-input')).typeText('john@example.com');
      await element(by.id('register-password-input')).typeText('password123');
      await element(by.id('register-confirm-password-input')).typeText('password123');
      
      await expect(element(by.id('register-name-input'))).toHaveText('John Doe');
      await expect(element(by.id('register-email-input'))).toHaveText('john@example.com');
    });

    it('should navigate to login after successful registration', async () => {
      await element(by.id('register-name-input')).typeText('John Doe');
      await element(by.id('register-email-input')).typeText('john@example.com');
      await element(by.id('register-password-input')).typeText('password123');
      await element(by.id('register-confirm-password-input')).typeText('password123');
      await element(by.id('register-submit-button')).tap();
      
      // Wait for alert and tap OK
      await waitFor(element(by.text('OK'))).toBeVisible().withTimeout(3000);
      await element(by.text('OK')).tap();
      
      await expect(element(by.id('login-screen'))).toBeVisible();
    });
  });

  describe('API GET Screen', () => {
    beforeEach(async () => {
      await element(by.id('home-api-get-button')).tap();
      await waitFor(element(by.id('api-get-screen'))).toBeVisible().withTimeout(2000);
    });

    it('should display API GET screen correctly', async () => {
      await expect(element(by.id('api-get-fetch-posts-button'))).toBeVisible();
      await expect(element(by.id('api-get-fetch-users-button'))).toBeVisible();
      await expect(element(by.id('api-get-search-input'))).toBeVisible();
    });

    it('should fetch and display posts data', async () => {
      await element(by.id('api-get-fetch-posts-button')).tap();
      
      // Wait for loading to appear and disappear
      await waitFor(element(by.id('api-get-loading'))).toBeVisible().withTimeout(5000);
      await waitFor(element(by.id('api-get-loading'))).not.toBeVisible().withTimeout(10000);
      
      // Check if data was loaded
      await expect(element(by.id('api-get-flatlist'))).toBeVisible();
      await expect(element(by.id('api-get-item-1'))).toBeVisible();
    });

    it('should fetch and display users data', async () => {
      await element(by.id('api-get-fetch-users-button')).tap();
      
      // Wait for loading to appear and disappear
      await waitFor(element(by.id('api-get-loading'))).toBeVisible().withTimeout(5000);
      await waitFor(element(by.id('api-get-loading'))).not.toBeVisible().withTimeout(10000);
      
      // Check if data was loaded
      await expect(element(by.id('api-get-flatlist'))).toBeVisible();
      await expect(element(by.id('api-get-item-1'))).toBeVisible();
    });

    it('should allow searching through fetched data', async () => {
      // First fetch some data
      await element(by.id('api-get-fetch-posts-button')).tap();
      await waitFor(element(by.id('api-get-loading'))).not.toBeVisible().withTimeout(10000);
      
      // Then search
      await element(by.id('api-get-search-input')).typeText('sunt');
      
      // The search should filter results
      await expect(element(by.id('api-get-flatlist'))).toBeVisible();
    });
  });

  describe('API POST Screen', () => {
    beforeEach(async () => {
      await element(by.id('home-api-post-button')).tap();
      await waitFor(element(by.id('api-post-screen'))).toBeVisible().withTimeout(2000);
    });

    it('should display API POST screen correctly', async () => {
      await expect(element(by.id('api-post-title-input'))).toBeVisible();
      await expect(element(by.id('api-post-body-input'))).toBeVisible();
      await expect(element(by.id('api-post-userid-input'))).toBeVisible();
      await expect(element(by.id('api-post-submit-button'))).toBeVisible();
    });

    it('should allow typing in all POST form inputs', async () => {
      await element(by.id('api-post-title-input')).typeText('Test Post Title');
      await element(by.id('api-post-body-input')).typeText('This is a test post body');
      await element(by.id('api-post-userid-input')).replaceText('2');
      
      await expect(element(by.id('api-post-title-input'))).toHaveText('Test Post Title');
      await expect(element(by.id('api-post-body-input'))).toHaveText('This is a test post body');
      await expect(element(by.id('api-post-userid-input'))).toHaveText('2');
    });

    it('should submit POST request and show response', async () => {
      await element(by.id('api-post-title-input')).typeText('Test Post');
      await element(by.id('api-post-body-input')).typeText('Test body content');
      await element(by.id('api-post-submit-button')).tap();
      
      // Wait for loading to appear and disappear
      await waitFor(element(by.id('api-post-loading'))).toBeVisible().withTimeout(5000);
      await waitFor(element(by.id('api-post-loading'))).not.toBeVisible().withTimeout(10000);
      
      // Check if response is displayed
      await expect(element(by.id('api-post-response'))).toBeVisible();
      
      // Wait for alert and tap OK
      await waitFor(element(by.text('OK'))).toBeVisible().withTimeout(3000);
      await element(by.text('OK')).tap();
    });

    it('should clear form when clear button is tapped', async () => {
      await element(by.id('api-post-title-input')).typeText('Test');
      await element(by.id('api-post-body-input')).typeText('Test body');
      await element(by.id('api-post-clear-button')).tap();
      
      await expect(element(by.id('api-post-title-input'))).toHaveText('');
      await expect(element(by.id('api-post-body-input'))).toHaveText('');
    });
  });

  describe('Navigation Flow', () => {
    it('should navigate through multiple screens', async () => {
      // Start at home
      await expect(element(by.id('home-screen'))).toBeVisible();
      
      // Go to login
      await element(by.id('home-login-button')).tap();
      await expect(element(by.id('login-screen'))).toBeVisible();
      
      // Login and go to profile
      await element(by.id('login-email-input')).typeText('test@example.com');
      await element(by.id('login-password-input')).typeText('password123');
      await element(by.id('login-submit-button')).tap();
      await waitFor(element(by.text('OK'))).toBeVisible().withTimeout(3000);
      await element(by.text('OK')).tap();
      await expect(element(by.id('profile-screen'))).toBeVisible();
      
      // Go to settings
      await element(by.id('profile-settings-button')).tap();
      await expect(element(by.id('settings-screen'))).toBeVisible();
      
      // Go to form
      await element(by.id('settings-form-button')).tap();
      await expect(element(by.id('form-screen'))).toBeVisible();
      
      // Submit form and go to list
      await element(by.id('form-firstname-input')).typeText('John');
      await element(by.id('form-lastname-input')).typeText('Doe');
      await element(by.id('form-phone-input')).typeText('1234567890');
      await element(by.id('form-message-input')).typeText('Test message');
      await element(by.id('form-submit-button')).tap();
      await waitFor(element(by.text('OK'))).toBeVisible().withTimeout(3000);
      await element(by.text('OK')).tap();
      await expect(element(by.id('list-screen'))).toBeVisible();
      
      // Tap on a list item to go to details
      await element(by.id('list-item-1')).tap();
      await expect(element(by.id('details-screen'))).toBeVisible();
    });
  });

  describe('Form Handling', () => {
    beforeEach(async () => {
      // Navigate to form screen through settings
      await element(by.id('home-login-button')).tap();
      await element(by.id('login-email-input')).typeText('test@example.com');
      await element(by.id('login-password-input')).typeText('password123');
      await element(by.id('login-submit-button')).tap();
      await waitFor(element(by.text('OK'))).toBeVisible().withTimeout(3000);
      await element(by.text('OK')).tap();
      await element(by.id('profile-settings-button')).tap();
      await element(by.id('settings-form-button')).tap();
      await waitFor(element(by.id('form-screen'))).toBeVisible().withTimeout(2000);
    });

    it('should fill and submit contact form', async () => {
      await element(by.id('form-firstname-input')).typeText('John');
      await element(by.id('form-lastname-input')).typeText('Doe');
      await element(by.id('form-phone-input')).typeText('1234567890');
      await element(by.id('form-message-input')).typeText('This is a test message');
      
      await element(by.id('form-submit-button')).tap();
      
      // Wait for success alert
      await waitFor(element(by.text('OK'))).toBeVisible().withTimeout(3000);
      await element(by.text('OK')).tap();
      
      // Should navigate to list screen
      await expect(element(by.id('list-screen'))).toBeVisible();
    });

    it('should clear form when clear button is tapped', async () => {
      await element(by.id('form-firstname-input')).typeText('John');
      await element(by.id('form-lastname-input')).typeText('Doe');
      await element(by.id('form-clear-button')).tap();
      
      await expect(element(by.id('form-firstname-input'))).toHaveText('');
      await expect(element(by.id('form-lastname-input'))).toHaveText('');
    });
  });

  describe('List and Search Functionality', () => {
    beforeEach(async () => {
      // Navigate to list screen
      await element(by.id('home-login-button')).tap();
      await element(by.id('login-email-input')).typeText('test@example.com');
      await element(by.id('login-password-input')).typeText('password123');
      await element(by.id('login-submit-button')).tap();
      await waitFor(element(by.text('OK'))).toBeVisible().withTimeout(3000);
      await element(by.text('OK')).tap();
      await element(by.id('profile-settings-button')).tap();
      await element(by.id('settings-form-button')).tap();
      await element(by.id('form-firstname-input')).typeText('John');
      await element(by.id('form-lastname-input')).typeText('Doe');
      await element(by.id('form-phone-input')).typeText('1234567890');
      await element(by.id('form-message-input')).typeText('Test');
      await element(by.id('form-submit-button')).tap();
      await waitFor(element(by.text('OK'))).toBeVisible().withTimeout(3000);
      await element(by.text('OK')).tap();
      await waitFor(element(by.id('list-screen'))).toBeVisible().withTimeout(2000);
    });

    it('should display list items correctly', async () => {
      await expect(element(by.id('list-item-1'))).toBeVisible();
      await expect(element(by.id('list-item-2'))).toBeVisible();
      await expect(element(by.id('list-search-input'))).toBeVisible();
    });

    it('should filter list items when searching', async () => {
      await element(by.id('list-search-input')).typeText('React');
      // Items should still be visible but filtered
      await expect(element(by.id('list-flatlist'))).toBeVisible();
    });

    it('should navigate to details when item is tapped', async () => {
      await element(by.id('list-item-1')).tap();
      await expect(element(by.id('details-screen'))).toBeVisible();
      await expect(element(by.id('details-item-title'))).toBeVisible();
    });
  });
});
