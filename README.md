# Metric/Imperial Unit Converter

A small web page that converts a number between metric and imperial units, in both directions at once.

**Live site:** https://preetlakra.github.io/unit-converter/

## Conversions

| Type | Units | Conversion used |
|---|---|---|
| Length | Meters and feet | 1 foot = 0.3048 meters |
| Volume | Liters and US gallons | 1 gallon = 3.785411784 liters |
| Mass | Kilograms and pounds | 1 pound = 0.45359237 kilograms |

## How to use it

1. Type a number in the box.
2. Click **Convert** or press Enter.

For example, `20` gives:

- 20 meters = 65.617 feet | 20 feet = 6.096 meters
- 20 liters = 5.283 gallons | 20 gallons = 75.708 liters
- 20 kilos = 44.092 pounds | 20 pounds = 9.072 kilos

The number must be greater than 0 and no more than 1 trillion. Anything else shows a message explaining what to change.

Results have 3 decimal places. Results smaller than 0.001 show 3 significant digits instead.

The page follows your device's light or dark theme and works on phones.

## Run it on your computer

There is nothing to install. Download the code and open `index.html` in a browser:

```bash
git clone https://github.com/preetlakra/unit-converter.git
```

## Files

- `index.html`: the page
- `index.css`: the styling, including the light and dark themes
- `index.js`: the conversion logic and input checks

Built with plain HTML, CSS and JavaScript.
