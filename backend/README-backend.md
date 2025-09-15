# Backend - Clínica (Node.js / Express)

Passos para rodar:
1. cd backend
2. npm install
3. cp .env.example .env (edite as variáveis)
4. npm run dev

Rotas principais:
- POST /api/auth/register
- POST /api/auth/login
- GET /api/appointments?date=YYYY-MM-DD
- POST /api/appointments
- PATCH /api/appointments/:id/status
- GET /api/users