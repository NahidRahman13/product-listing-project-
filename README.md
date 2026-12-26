# Mejo Product Catalogue

An online catalogue for Mejo, the brand of Yousuf Agro Food & Beverage Ltd. in Bangladesh. Shop owners can find a product, see how many pieces come in a carton, build a list and ask the company for the price.

![Products standing on a shelf, with search and category buttons above](docs/catalogue.png)

## Features

- **Search** by name, category or size, such as "mustard oil" or "500ml"
- **Category filter** that shows the number of matching products
- **Product window** with every pack size, and a live count of pieces for the number of cartons
- **Inquiry list** saved in the browser, which can be sent by email or copied to WhatsApp
- **Links that can be shared:** search, category and open product are kept in the address, and the Back button works
- **Layout** for phone, tablet and desktop, usable with only a keyboard

![Product window with pack sizes and number of cases](docs/product.png)

## Built with

React 19, Vite and plain CSS. Tests use Vitest and React Testing Library.

## Run it

You need Node.js 22 or newer.

```
git clone https://github.com/NahidRahman13/product-listing-project-.git
cd product-listing-project-
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm test` | Runs the tests |
| `npm run lint` | Checks the code style |
| `npm run build` | Makes the finished site in `dist` |

## Where things are

| File | Contents |
|---|---|
| `src/data/products.js` | Products, categories and pack sizes |
| `src/data/company.js` | Address, phone and email |
| `src/catalogue.js` | Search, inquiry list and message text, without any React |
| `src/hooks.js` | Address bar, saved list and dialog behaviour |
| `src/components` | The parts of the page |

To add a product, add an entry to `products.js` and a picture with the same `id` to `src/assets/products`.

## Limits

- There is no backend. "Write email" opens the visitor's own email app, and nothing is sent from the site.
- Prices are not shown. The company gives them on request.

The Mejo name, logo and product pictures belong to their owners.
