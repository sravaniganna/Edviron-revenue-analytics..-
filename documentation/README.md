
# Edviron Revenue & Settlement Analytics - Professional Submission

## Stack
- Backend: Node.js + Express + PostgreSQL
- Frontend: React (Vite)
- BI: Power BI (DAX model described)
- Excel: Revenue computation model

## Revenue Logic
ERP Revenue = Merchant Pricing – Partner Pricing
Edviron Net Revenue = Partner Pricing – Edviron Buying
Edviron Gross Revenue = ERP Revenue + Edviron Net Revenue

## Power BI DAX
ERP Revenue = SUMX(Data, Data[Merchant Pricing] - Data[Partner Pricing])
Edviron Net = SUMX(Data, Data[Partner Pricing] - Data[Edviron Buying])
Edviron Gross = [ERP Revenue] + [Edviron Net]

## How to Run Backend
1. Create PostgreSQL DB
2. Run schema.sql
3. Add .env file
4. npm install
5. node server.js

## Dashboard Requirements Covered
✔ KPI Tiles
✔ Revenue Split
✔ Time Trend
✔ Gateway Analysis
✔ ERP Filter
✔ Date Filter
