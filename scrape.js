const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  const seeds = [5,6,7,8,9,10,11,12,13,14];
  let grandTotal = 0;
  
  for (const seed of seeds) {
    console.log(`Visiting seed ${seed}...`);
    await page.goto(`https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`);
    
    // Wait for tables to load (dynamic content)
    await page.waitForSelector('table');
    
    // Extract all numbers from table cells
    const numbers = await page.evaluate(() => {
      const tables = document.querySelectorAll('table');
      let nums = [];
      tables.forEach(table => {
        const cells = table.querySelectorAll('td');
        cells.forEach(cell => {
          const text = cell.textContent.trim();
          const num = parseFloat(text);
          if (!isNaN(num)) nums.push(num);
        });
      });
      return nums;
    });
    
    const sum = numbers.reduce((a, b) => a + b, 0);
    console.log(`Seed ${seed} sum: ${sum}`);
    grandTotal += sum;
  }
  
  console.log(`GRAND TOTAL: ${grandTotal}`);
  await browser.close();
})();
