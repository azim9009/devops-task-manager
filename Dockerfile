# Сборка статики и установка библиотек из зафиксированного lock-файла.
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --include=dev --no-audit --no-fund
COPY scripts/build.js scripts/
COPY public public
RUN npm run build && npm prune --omit=dev --no-audit --no-fund

# В рабочем слое нет инструментов разработки и пользовательских данных.
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=3000
COPY --from=build /app/node_modules node_modules
COPY --from=build /app/dist dist
COPY src src
COPY index.js package.json ./
RUN mkdir -p data && chown node:node data
USER node
EXPOSE 3000
HEALTHCHECK --interval=10s --timeout=4s --start-period=5s --retries=5 CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "index.js"]
