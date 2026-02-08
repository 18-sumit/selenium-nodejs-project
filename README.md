# Selenium Web Scraping - Infinite Scroll

A Node.js web scraping project that uses Selenium WebDriver to extract product information from websites with infinite scrolling functionality.

## Overview

This project demonstrates automated web scraping using Selenium WebDriver in a headless Chrome browser. It handles dynamic content loading by automatically scrolling through infinite scroll pages and extracting product data into a structured CSV format.

## What This Project Does

The scraper performs the following operations:

1. **Launches Headless Browser** - Initializes Chrome in headless mode for efficient, background scraping
2. **Navigates to Target Page** - Visits the infinite scrolling product page
3. **Handles Dynamic Content** - Automatically scrolls to the bottom repeatedly until all content is loaded
4. **Extracts Product Data** - Collects product names and prices from the page
5. **Exports to CSV** - Saves the scraped data to a CSV file for easy analysis

## How It Works

### Infinite Scroll Detection

The script uses a smart scrolling mechanism:
- Scrolls to the bottom of the page
- Waits 3 seconds for new content to load
- Compares current page height with previous height
- Continues until no new content appears

### Data Extraction

```javascript
// Locates all product containers
.product-info (parent)
  ├── .product-name (child)
  └── .product-price (child)
```

The scraper finds all product containers and extracts the name and price from each one.

## Prerequisites

- Node.js (v14 or higher)
- Chrome browser installed
- npm or yarn package manager

## Installation

1. Clone or download this repository

2. Install dependencies:
   ```bash
   npm install
   ```

3. Required packages:
   - `selenium-webdriver` - For browser automation
   - `chromedriver` - Chrome browser driver (auto-installed with selenium-webdriver)

## Usage

Run the scraper:

```bash
node test.js
```

The script will:
- Launch Chrome in headless mode
- Scrape the target website
- Display product names and prices in the console
- Generate `ProductDetails.csv` with the results

## Output

### Console Output
Arrays of product names and prices are logged to the console.

### CSV File
A `ProductDetails.csv` file is created with the following format:
```
name,price
Product Name 1,$19.99
Product Name 2,$29.99
...
```

## Project Structure

```
selenium-nodejs-project/
├── test.js              # Main scraper script
├── ProductDetails.csv   # Generated output file
├── package.json         # Project dependencies
└── README.md           # Project documentation
```

## Key Features

- ✅ Headless browser execution (no GUI)
- ✅ Automatic infinite scroll handling
- ✅ Dynamic content loading detection
- ✅ CSS selector-based data extraction
- ✅ CSV export functionality
- ✅ Error handling and graceful shutdown

## Technical Details

**Target Website:** `https://www.scrapingcourse.com/infinite-scrolling`

**Browser:** Chrome (headless mode)

**Scroll Wait Time:** 3 seconds between scrolls

**Data Points Extracted:**
- Product names (`.product-name`)
- Product prices (`.product-price`)

## Error Handling

The script includes comprehensive error handling:
- Try-catch blocks for scraping operations
- Error logging for file write operations
- Ensures browser session closes even if errors occur

## Notes

- The scraper respects the website's loading time with appropriate wait periods
- Headless mode reduces resource consumption
- The script automatically quits the browser session after completion

## Future Enhancements

Potential improvements could include:
- Command-line arguments for custom URLs
- Configurable wait times
- Multiple output formats (JSON, Excel)
- Proxy support
- Concurrent scraping of multiple pages

---

**Disclaimer:** Always ensure you have permission to scrape a website and comply with its robots.txt file and terms of service.
