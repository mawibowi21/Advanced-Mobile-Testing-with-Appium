import { $, expect } from '@wdio/globals'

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

        // Isi field name
        const nameField = await $('id:io.appium.android.apis:id/username_edit');
        await nameField.waitForDisplayed({ timeout: 5000 });
        await nameField.setValue('Mawi');

        // Isi password
        const passwordField = await $('id:io.appium.android.apis:id/password_edit');
        await passwordField.waitForDisplayed({ timeout: 5000 });
        await passwordField.setValue('password123');

        // Verify
        await expect(nameField).toHaveText('Mawi'); // Nama akan terbaca teksnya
        await expect(passwordField).toBeDisplayed();

        // Klik tombol OK
        const btnOk = await $('id:android:id/button1');
        await btnOk.click();

        // Jeda sebelum menutup sesi tes
        await browser.pause(3000);
    });
});