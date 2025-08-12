FROM node:20-alpine
WORKDIR /app
COPY package.json package.json
COPY . .
RUN npm install --silent
EXPOSE 3000
CMD ["npm", "start"]
