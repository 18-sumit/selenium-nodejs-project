const { Builder, By, until } = require("selenium-webdriver");



async function testBrowserStackLogin() {
  let driver = await new Builder().forBrowser("chrome").build();
  
  try {
    // Navigate to BrowserStack sign-in page
    await driver.get("https://browserstack.com/users/sign_in");
    
    console.log("Navigated to BrowserStack login page");
    
    // Wait for the email input field to be visible
    const emailField = await driver.wait(
      until.elementLocated(By.id("user_email_login")),
      10000
    );
    
    console.log("Email field located");
    
    // Wait for the password field to be visible
    const passwordField = await driver.wait(
      until.elementLocated(By.id("user_password")),
      10000
    );
    
    console.log("Password field located");
    
    // Enter credentials
    await emailField.clear();
    await emailField.sendKeys("your-emailid"); // Replace with your email
    
    await passwordField.clear();
    await passwordField.sendKeys("your-password"); // Replace with your password
    
    console.log("Credentials entered");
    
    // Find and click the "Sign me in" button
    const loginButton = await driver.findElement(
      By.css("input[type='submit'][value='Sign me in']")
    );
    
    await loginButton.click();
    
    console.log("Login button clicked");
    
    // Wait for successful login - you can adjust this based on where you're redirected
    // Common redirects: dashboard, products page, etc.
    await driver.wait(
      until.urlContains("dashboard"),
      15000
    ).catch(() => {
      // Alternative: wait for any URL change from sign_in page
      return driver.wait(
        async () => {
          const currentUrl = await driver.getCurrentUrl();
          return !currentUrl.includes("sign_in");
        },
        15000
      );
    });
    
    const currentUrl = await driver.getCurrentUrl();
    console.log("Login Success! Current URL:", currentUrl);
    
  } catch (err) {
    console.error("Test failed:", err.message);
    
    // Take screenshot on failure for debugging
    try {
      const screenshot = await driver.takeScreenshot();
      require("fs").writeFileSync("error_screenshot.png", screenshot, "base64");
      console.log("Screenshot saved as error_screenshot.png");
    } catch (screenshotErr) {
      console.error("Could not take screenshot:", screenshotErr.message);
    }
    
  } finally {
    // Keep browser open for 5 seconds to see the result
    await driver.sleep(5000);
    await driver.quit();
  }
}

testBrowserStackLogin();