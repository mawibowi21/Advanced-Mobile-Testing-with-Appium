import { $ } from '@wdio/globals'
import Page from './page.js';
/**
 * sub page containing specific selectors and methods for a specific page
 */
class LoginPage extends Page {
    
    public get inputUsername () {
        return $('id:io.appium.android.apis:id/username_edit');
    }

    public get inputPassword () {
        return $('id:io.appium.android.apis:id/password_edit');
    }

    public get btnSubmit () {
        return $('id:android:id/button1');
    }

    /**
     * a method to encapsule automation code to interact with the page
     * e.g. to login using username and password
     */
    public async login (username: string, password: string) {
        await this.inputUsername.waitForDisplayed({ timeout: 7000 });
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
    }
    /**
     * overwrite specific options to adapt it to page object
     */
    public open () {
        return super.open('login');
    }
}

export default new LoginPage();
