# Stage 1: Build
FROM node:24-slim AS builder
WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends python3  build-essential sqlite3  && rm -rf /var/lib/apt/lists/*
# Копируем конфиги и зависимости
COPY package*.json ./
COPY prisma ./prisma/
COPY tsconfig.json ./

# Устанавливаем зависимости и генерируем клиент Prisma
RUN npm install
RUN npx prisma generate

# Копируем исходники и компилируем (если нужно) или оставляем для tsx
COPY . .

# Stage 2: Run
FROM node:24-slim
WORKDIR /app

COPY --from=builder /app /app

EXPOSE 3000

# Запускаем через tsx (как в твоем dev скрипте)
CMD ["npm", "run", "dev:basic"]
