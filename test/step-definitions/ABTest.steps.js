import { Given , When, Then} from '@wdio/cucumber-framework';

Given(/^user opens the A\/B Test page$/, async () => {
  await browser.url(''); 
  await (await $("//a[text()='A/B Testing']")).click();
  await browser.pause(2000);
});