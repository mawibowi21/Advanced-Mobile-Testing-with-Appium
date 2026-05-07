import { $, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'

describe('My Login application', () => {
    it('should login with valid credentials', async () => {
        // Tunggu aplikasi siap
        await browser.pause(5000); 

        // Klik menu App
        const menuApp = await $('~App');
        await menuApp.click();
    
        // Klik Alert Dialogs
        const menuAlert = await $('~Alert Dialogs');
        await menuAlert.click();

        // Scroll & Klik 'Text Entry dialog' (Sudah pakai d kecil sesuai Inspector)
        const textEntryMenu = await $('~Text Entry dialog');
        await textEntryMenu.scrollIntoView({ direction: 'down' });

        await browser.pause(2000); // Jeda agar scroll selesai

        await textEntryMenu.click();

        await browser.pause(2000);
        // Panggil actions - POM
        await LoginPage.inputUsername.setValue('Mawi');
        await LoginPage.inputPassword.setValue('password123');
        // Verifikasi
        await expect(LoginPage.inputUsername).toHaveText('Mawi');
        await expect(LoginPage.inputPassword).toHaveAttribute('password', 'true');
        await LoginPage.btnSubmit.click();
        // Jeda sebelum menutup sesi tes
        await browser.pause(3000);
    });
});