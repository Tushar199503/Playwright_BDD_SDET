import {Before,After, BeforeAll, AfterAll} from '@cucumber/cucumber';
import {BrowserManager} from './browserManager';
import {ENV} from '../config/env';

Before(async function () {
    const page = await BrowserManager.getPage(ENV.browser);
    this.page = page;
});



After(async function (scenario) {
    if(scenario.result?.status === 'FAILED'){
        const screenshot = await this.page.screenshot({path: `screenshots/${scenario.pickle.name}.png`, fullPage: true});
        this.attach(screenshot, 'image/png');
    }       
    await this.page.close();        
});