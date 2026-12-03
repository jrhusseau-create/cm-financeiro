{
  "name": "cm-financeiro-webhook",
  "version": "1.0.0",
  "description": "Webhook Mercado Pago para CM Financeiro",
  "main": "webhook.js",
  "scripts": {
    "start": "node webhook.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "firebase-admin": "^12.0.0",
    "mercadopago": "^2.0.0",
    "body-parser": "^1.20.2",
    "dotenv": "^16.3.1"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
