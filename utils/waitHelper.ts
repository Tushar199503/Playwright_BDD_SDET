import {Page, Locator} from 'playwright';

export class WaitHelper {

    static async waitVisible(selector:Locator){
            await selector.waitFor({state:'visible'});

    }

    static async waitHidden(page:Page, selector:string){
            await page.waitForSelector(selector, {state:'hidden'});

    }

    static async waitAttach(page:Page, selector:string){
            await page.waitForSelector(selector, {state:'attached'});

    }

    static async waitNavigation(page:Page){
            await page.waitForLoadState('networkidle');

    }

    static async staticWait(ms:number){
            await new Promise(res => setTimeout(res, ms));

    }


}