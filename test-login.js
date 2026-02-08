const { Builder, By, until } = require("selenium-webdriver");

async function testLogin() {
  let driver = await new Builder().forBrowser("chrome").build();
  try {
    // target website name is changed 
    await driver.get("https://anywebsite.in/login");

    // Locate input fields
    const emailField = await driver.findElement(By.name("email"));
    const passwordField = await driver.findElement(By.name("password"));
    const loginBtn = await driver.findElement(By.xpath("//button[normalize-space()='Login']"));

    await emailField.sendKeys("your-emailid");
    await passwordField.sendKeys("your-password");

    await loginBtn.click();

    // Wait for dashboard indicator
    await driver.wait(until.urlContains("dashboard"), 5000);

    console.log("Login Success!");
  } catch (err) {
    console.error("Test failed:", err);
  } finally {
    await driver.quit();
  }
}

testLogin();
