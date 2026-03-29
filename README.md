# Blockchain DevOps Framework

## Requirements
- Node.js
- Ganache
- Truffle
- React

---

## Step 1: Start Ganache
Open Ganache and start workspace.
It will run at:
http://127.0.0.1:7545

---

## Step 2: Deploy Smart Contract
cd blockchain
npm install
truffle compile
truffle migrate --reset

Copy contract address and paste inside:
backend/controllers/pipelineController.js

Also copy ABI JSON from:
blockchain/build/contracts/DevOpsAudit.json
and paste into:
backend/abi/DevOpsAudit.json

---

## Step 3: Run Backend
cd backend
npm install
node server.js

Backend runs at:
http://localhost:5000

---

## Step 4: Run Frontend
cd frontend
npm install
npm start

Frontend runs at:
http://localhost:3000
