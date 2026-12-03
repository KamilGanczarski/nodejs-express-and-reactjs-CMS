FROM node:24-alpine
WORKDIR /usr/src/app
COPY package.json .
COPY . .
RUN npm install --legacy-peer-deps
RUN mkdir node_modules/.cache && chmod -R 777 node_modules/.cache
RUN npm rebuild node-sass
