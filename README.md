# MRV-Atelier

Phone-first shop floor app for VALENTINI. Floor staff see manufacturing orders, start them, report a problem, and finish them. Finishing takes the materials out of stock and adds the made product. They can also look at BOMs as a tree, count stock, and mark purchases received.

New orders, quotes and BOMs are made in the ERP, not here.

## How it runs

- Plain static site on GitHub Pages. No build step.
- Data lives in Supabase (the same project as the ERP). Sign-in is email and password, each person with their own account.
- The key in `index.html` is the publishable key. It is meant to be public; row level security decides what each account can see and change.
- Open the page with `#demo` at the end of the address to try it with sample data that stays in your browser.

## Turn on GitHub Pages

Settings > Pages > Build and deployment > Source: Deploy from a branch > Branch: `main`, folder `/ (root)` > Save.
The app is then at https://melrvalentini.github.io/mrv-atelier/

## Supabase setup it needs

The app reads `products`, `bom`, `products_bom_in`, `products_bom_out`, `mo`, `po`, `products_po` and `stock_movements`.
Finishing, problems, counts and receiving turn on once `mo` has the columns `quantity`, `parent` and `problem`, and stock is updated by the database when an order is finished, a purchase is received or a count is saved.
