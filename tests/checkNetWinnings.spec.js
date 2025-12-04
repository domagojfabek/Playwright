// @ts-check
import { test, expect } from '@playwright/test';

const STAKE = 1;
const HANDLING_FEE = 0.05;
const WINNING_TAX = 0.1;

function calculateNetWinning(stake, value, handlingFee, winningTax) {
    const afterHandling = Math.floor(stake * value * (1 - handlingFee) * 100) / 100;
    const tax = Math.ceil((afterHandling - stake) * winningTax * 100) / 100;
    return (afterHandling - tax).toFixed(2).replace('.', ',');
}

test('check net winnings', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL('/');

    await page.locator('a[href="/sport"]').nth(0).click();
    await expect(page.locator('div.items a[href="/sport"]')).toHaveClass('item selected');
    
    const cell = page.locator('td').nth(1);
    await cell.click();

    const raw = await cell.innerText();
    const value = Number(raw.trim().replace(',', '.'));

    await page.fill('input.custom-input', String(STAKE));

    const netWinning = calculateNetWinning(STAKE, value, HANDLING_FEE, WINNING_TAX);

    await expect(
        page.locator('.SlipPreparationFinancialHeader-module_value__NjUAA').nth(1)  
    ).toContainText(`${netWinning} €`);
    ;}
);
