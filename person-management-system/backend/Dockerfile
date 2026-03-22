FROM node:20
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSe 5000
CMD ["npm", "run", "dev"]
