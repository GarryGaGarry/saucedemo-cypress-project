FROM cypress/included:13.13.0

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

CMD ["npm", "run", "cy:run"]
