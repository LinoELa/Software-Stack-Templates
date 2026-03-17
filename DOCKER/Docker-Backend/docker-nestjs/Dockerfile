FROM node:20-alpine AS builder

WORKDIR /opt/src

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM node:20-alpine

WORKDIR /opt/src

COPY package*.json ./
RUN npm install --omit=dev && npm cache clean --force

COPY --from=builder /opt/src/dist ./dist

ENV PORT=3000
ENV NODE_ENV=production

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 CMD wget -qO- "http://127.0.0.1:${PORT}/health" || exit 1

CMD ["npm", "run", "start:prod"]
