# syntax=docker/dockerfile:1

# Build the static FE bundle.
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

ARG VITE_DASHBOARD_URL
ARG VITE_PLAYSTORE_URL
ENV VITE_DASHBOARD_URL=${VITE_DASHBOARD_URL}
ENV VITE_PLAYSTORE_URL=${VITE_PLAYSTORE_URL}

RUN npm run build

# Serve the app and proxy API calls server-side, keeping browser requests same-origin.
FROM nginx:alpine

ENV API_UPSTREAM=http://11.1.1.5:7006
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

EXPOSE 5173
