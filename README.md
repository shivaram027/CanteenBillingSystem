# Canteen Billing System

A simple canteen billing application built with Node.js, Express, HTML, CSS and JavaScript.

## Features
- Enter a student's name.
- Select quantities for Veg biryani, Masala dosa and Tea.
- Calculate subtotal, 5% GST and total.
- Generate a bill with an order ID.
- Save bills in `bills.json`.
- View saved bills using the REST endpoint.

## Requirements
- Node.js (LTS version recommended)
- npm

## Run the application

1. Extract this project folder.
2. Open the folder in VS Code.
3. Open the VS Code terminal in this folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the server:

   ```bash
   npm start
   ```

6. Open this address in your browser:

   http://localhost:3000

## API endpoints

### Create a bill
`POST http://localhost:3000/api/bills`

Example JSON body:

```json
{
  "studentName": "Ravi Kumar",
  "quantities": {
    "Veg biryani": 2,
    "Masala dosa": 0,
    "Tea": 1
  }
}
```

Successful response: HTTP `201 Created`.

### Get all saved bills
`GET http://localhost:3000/api/bills`

## Example calculation

For 2 Veg biryanis and 1 Tea:

- Subtotal = (2 × 120) + (1 × 15) = ₹255.00
- GST = 5% of 255 = ₹12.75
- Total = ₹267.75

## GitHub

After testing, create a GitHub repository and push the project:

```bash
git init
git add .
git commit -m "Complete canteen billing system"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```
