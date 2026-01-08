FROM node:19-alpine AS build
WORKDIR /app

COPY . .

RUN npm install
RUN npx next telemetry disable
RUN npm run build
FROM node:20-alpine AS deploy

WORKDIR /app
ENV NODE_ENV production

COPY --from=build /app/public ./public
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static

EXPOSE 3000
ENV PORT 3000

CMD ["npm", "run", "start:prod"]
