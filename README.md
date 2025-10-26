# EasyMeds (MEAN-style)

Suggest medicines based on user symptoms, age, and issue frequency (acute | recurrent | chronic).

## Stack
- Node.js + Express
- MongoDB + Mongoose
- AngularJS (served statically from the backend)

## Quick start

1) Install dependencies

```bash
npm install
```

2) Start MongoDB (Docker)

```bash
docker compose up -d mongo
```

3) Seed sample data

```bash
npm run seed
```

4) Start the server (serves API and frontend)

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Configuration
Environment variables (optional):

- `PORT` (default: 3000)
- `MONGO_URI` (default: mongodb://localhost:27017/easymeds)

## API

POST `/api/suggest`

```json
{
  "symptoms": ["fever", "headache"],
  "age": 28,
  "frequency": "acute"
}
```

Response:

```json
{
  "inputs": {"symptoms": ["fever", "headache"], "age": 28, "frequency": "acute"},
  "count": 1,
  "suggestions": [
    {"name":"Paracetamol (Acetaminophen)", "dosage":"...", "matchedSymptoms":2, "score":3}
  ]
}
```

> Not medical advice. For chronic or severe conditions, consult a healthcare professional.



