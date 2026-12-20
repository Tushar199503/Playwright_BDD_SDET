import { Given, When, Then } from '@cucumber/cucumber';
import {LoginPage} from '../../pages/login.page';
import {ENV} from '../../config/env';
import { Logger } from '../../utils/logger';
import {loginData} from '../../utils/testData';

let loginPage: LoginPage;

Given('user is on the login page', async function () {
    Logger.info('Navigating to the login page');
  loginPage = new LoginPage(this.page);
  await loginPage.navigation(ENV.baseUrl);
});

When('user enters {string} and {string}', async function (username, password) {
    Logger.info('Enter the credentials');
  await loginPage.login(username, password);
});

Then('user should see {string}', async function (result) {
  Logger.info(`Open login page: ${result}`);
});


When('user logs in with test data', async function () {

  for (const data of loginData) {
    Logger.info(`Logging in with username: ${data.username} and password: ${data.password}`);
    await loginPage.login(data.username, data.password);
    Logger.info(`Login result: ${data.result}`);
  }


});