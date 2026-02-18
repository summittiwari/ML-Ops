FROM node:20

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
EXPOSE 3000

CMD ["npm", "start"]




# -FROM node:latest
# -
# -COPY package.json /app/
# -COPY src/index.js /app/
# -
# -WORKDIR /app
# -
# -
# -RUN npm install 
# -
# -CMD [ "node", "src/index.js" ]