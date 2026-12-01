sudo systemctl start docker
mkdir -p ~/program2
cd ~/program2
mkdir src
nano src/index.js
const express = require('express');

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Hello from multi-stage Docker!');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
nano package.json
{
  "name": "program-2",
  "version": "1.0.0",
  "description": "A Node.js app with multi-stage Dockerfile",
  "main": "dist/index.js",
  "scripts": {
    "start": "node dist/index.js",
    "build": "mkdir -p dist && cp -r src/* dist/"
  },
  "author": "Deepika K",
  "license": "MIT",
  "dependencies": {
    "express": "^4.18.2"
  }
}
npm install
nano Dockerfile
# Stage 1: Build Stage

FROM node:20-alpine AS builder

# Set working directory

WORKDIR /app

# Copy package files

COPY package.json package-lock.json ./

# Install dependencies

RUN npm install

# Copy application source code

COPY . .

# Build the application

RUN npm run build


# Stage 2: Production Stage

FROM node:20-alpine

# Set working directory

WORKDIR /app

# Copy necessary files from build stage

COPY --from=builder /app/package.json ./

COPY --from=builder /app/package-lock.json ./

COPY --from=builder /app/dist ./dist

COPY --from=builder /app/node_modules ./node_modules

# Expose application port

EXPOSE 3000

# Start the application

CMD ["node", "dist/index.js"]
sudo docker build -t program-2 .
  sudo docker run -it -p 3000:3000 program-2
