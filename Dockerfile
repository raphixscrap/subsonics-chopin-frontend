FROM node:lts

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

RUN npm install -g http-server

EXPOSE 4001

CMD ["http-server", "dist", "-p", "4001", "-P", "http://localhost:4001?/"]