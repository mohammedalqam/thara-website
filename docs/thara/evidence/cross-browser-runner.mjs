import { firefox, webkit } from '../../../apps/web/node_modules/@playwright/test/index.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const results=[];
for(const type of [firefox,webkit]) {
 let browser;
 try {
  browser=await type.launch({headless:true});
  const context=await browser.newContext();const page=await context.newPage();
  for(const width of [320,390,768,1440]) {
   await page.setViewportSize({width,height:844});await page.goto('http://127.0.0.1:3000/design-system');await page.evaluate(()=>document.fonts.ready);
   assert.equal(await page.locator('html').getAttribute('dir'),'rtl');assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.ok(await page.evaluate(()=>document.fonts.check('400 48px "Amiri"','ثرا')));
   await page.getByRole('button',{name:'فتح قائمة الأقسام'}).click();assert.ok(await page.getByRole('dialog',{name:'استكشف النظام'}).isVisible());
   for(let i=0;i<12;i++){await page.keyboard.press('Tab');assert.ok(await page.evaluate(()=>document.activeElement.closest('dialog')?.open));}
   await page.keyboard.press('Escape');assert.ok(await page.getByRole('button',{name:'فتح قائمة الأقسام'}).evaluate(el=>el===document.activeElement));
   await page.getByRole('button',{name:'افتح الحوار التجريبي'}).click();await page.keyboard.press('Escape');
   await page.getByRole('button',{name:'اختبر التحقق محلياً'}).click();assert.equal(await page.getByRole('textbox',{name:'الاسم التجريبي'}).getAttribute('aria-invalid'),'true');
   await page.addStyleTag({content:'html { font-size:200%; }'});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  results.push({engine:type.name(),version:browser.version(),status:'Pass',widths:[320,390,768,1440],checks:['RTL/reflow','real font loaded','menu focus cycle and Escape/restore','dialog','local validation','200% text'],actualDevice:false});
  await context.close();
 }catch(e){results.push({engine:type.name(),status:browser?'Fail':'Blocked',error:String(e.message).slice(0,2000),actualDevice:false});}
 finally {await browser?.close();}
}
await fs.writeFile(new URL('./cross-browser.json',import.meta.url),JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));
