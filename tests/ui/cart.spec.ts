import { test } from '../../fixtures/testFixtures';
import { users } from '../../utils/testData';

test.describe('SauceDemo — Cart', () => {
  test('adding an item updates the cart badge @smoke', async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
    await inventoryPage.addFirstItemToCart();
    await inventoryPage.expectCartCount('1');
  });
});
