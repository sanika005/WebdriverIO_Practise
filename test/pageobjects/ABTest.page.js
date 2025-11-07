class ABTestPage {
  async open() {
    await browser.url('');
    console.log('✅ Navigated to the A/B Test page');
  }
  // Locator for A/B Testing link
  get linkABTesting() { 
        return $("//a[text()='A/B Testing']"); 
  }

  // Method to click on A/B Testing link
  async clickABTesting() {
        await (await this.linkABTesting).click();
        console.log('✅ Clicked on A/B Testing link');
  }
}

export default new ABTestPage();
