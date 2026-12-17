# Dockerfile sencillo para servir la aplicación con el servidor de Node.js de Next.js.
# Es la versión fácil de leer. La plantilla oficial usa "output: standalone" y da una imagen
# más pequeña: https://github.com/vercel/next.js/tree/canary/examples/with-docker
# No se probó en el equipo donde se escribió el curso: constrúyelo y revísalo con el agente.

FROM node:24-slim
WORKDIR /app

# Primero las dependencias: esta capa se reutiliza mientras no cambie package.json
COPY package.json package-lock.json ./
RUN npm ci

# Después el código, y se construye para producción
COPY . .
RUN npm run build

ENV NODE_ENV=production
EXPOSE 3000
CMD ["npm", "run", "start"]
