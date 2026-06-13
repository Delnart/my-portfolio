# Контекст збірки — корінь репозиторію (див. docker-compose.yml)
FROM node:22-alpine AS build
WORKDIR /repo
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/package.json
COPY apps/web/package.json apps/web/package.json
RUN npm ci -w api
COPY apps/api apps/api
WORKDIR /repo/apps/api
RUN npx prisma generate && npx nest build

FROM node:22-alpine
WORKDIR /repo
ENV NODE_ENV=production
COPY --from=build /repo/node_modules node_modules
COPY --from=build /repo/apps/api apps/api
WORKDIR /repo/apps/api
EXPOSE 4000
# Міграції + seed (ідемпотентний — пропускає, якщо дані вже є) + старт
CMD ["sh", "-c", "npx prisma migrate deploy && npx tsx prisma/seed.ts && node dist/main.js"]
