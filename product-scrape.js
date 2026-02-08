const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const fs = require('fs');

async function main() {
    const options = new chrome.Options().addArguments('--headless');

    const driver = new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();

    const namesArray = [];
    const pricesArray = [];
    const stockStatus = [];

    try {
        let page = 1;

        while (true) {
            const url =
                page === 1
                    ? 'https://anywebsiste.in/product' // website name is changed due to permission issue
                    : `https://anywebsite.in/product?page=${page}`;

            console.log(`Scraping page ${page}...`);
            await driver.get(url);

            // small delay for page render
            await driver.sleep(1500);

            const productCards = await driver.findElements(
                By.css('div.grid > div.relative')
            );

            // stop condition (NO timeout now)
            if (productCards.length === 0) {
                console.log('No more products. Finished scraping.');
                break;
            }

            for (let i = 0; i < productCards.length; i++) {
                try {
                    const cards = await driver.findElements(
                        By.css('div.grid > div.relative')
                    );
                    const card = cards[i];

                    const name = await card.findElement(By.css('h3')).getText();
                    const price = await card
                        .findElement(By.css('div.flex.items-baseline p'))
                        .getText();

                    let stock = 'N/A';
                    try {
                        stock = await card
                            .findElement(By.css('p.text-green-600'))
                            .getText();
                    } catch (_) { }

                    namesArray.push(name);
                    pricesArray.push(price);
                    stockStatus.push(stock);

                } catch {
                    console.warn(`Skipped a stale product on page ${page}`);
                }
            }

            page++;
        }


        console.log(`Total products scraped: ${namesArray.length}`);

        // write to CSV
        let productsData = 'name,price,stock\n';
        for (let i = 0; i < namesArray.length; i++) {
            productsData += `"${namesArray[i]}","${pricesArray[i]}","${stockStatus[i]}"\n`;
        }

        fs.writeFileSync('ProductDetails.csv', productsData);
        console.log('ProductDetails.csv created successfully');

    } catch (error) {
        console.error('An error occurred:', error);
    } finally {
        await driver.quit();
    }
}

main();
