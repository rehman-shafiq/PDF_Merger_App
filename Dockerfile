# Node image istemal karein
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

# Vite ko host mode mein chalane ke liye
CMD ["npm", "run", "dev", "--", "--host"]