const { Builder, By } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome')
const fs = require('fs')

async function main() {
    // set the browser options - will not open the GUI of browser
    const options = new chrome.Options().addArguments('--headless');

    // initializing the web-driver
    let driver = new Builder().forBrowser('chrome').setChromeOptions(options).build();
    try {
        // Navigate to the target web-page
        await driver.get('https://www.scrapingcourse.com/infinite-scrolling');
        // extract the HTML of target webpage
        // const html = await driver.getPageSource();
        // console.log(html);

        // Look to keep scrolling untill no more content is loaded
        let lastHeight = 0;
        while (true) {
            // scroll to end of the page
            await driver.executeScript('window.scrollTo(0,document.body.scrollHeight)')

            // wait for 3sec
            await driver.sleep(3000)

            // get the current height of the page:
            const currentHeight = await driver.executeScript('return document.body.scrollHeight')

            // breaking the loop if no more content is available
            if (currentHeight === lastHeight) {
                break
            }
            lastHeight = currentHeight;

        }

        // locate the parent elements
        let parentElements = await driver.findElements(By.css('.product-info'));

        const namesArray = [];
        const pricesArray = []

        for (let parentElement of parentElements) {
            //find child elements within the parent element
            let names = await parentElement.findElement(By.css('.product-name'))
            let prices = await parentElement.findElement(By.css('.product-price'))

            // pushing the data into the respective arrays
            namesArray.push(await names.getText())
            pricesArray.push(await prices.getText())
        }

        console.log(namesArray)
        console.log(pricesArray)

        // export to csv file
        let productsData = "name,price\n";
        for (let i = 0; i < namesArray.length; i++) {
            productsData += `${namesArray[i]},${pricesArray[i]}\n`;
        }
        fs.writeFile("ProductDetails.csv", productsData, err => {
            if (err) {
                console.log("Error:", err)
            } else {
                console.log("Success!   ")
            }
        })

    } catch (error) {
        console.log('An error occured:', error)
    }
    finally {
        // quit browser session
        await driver.quit();
    }
}
main();