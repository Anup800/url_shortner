# Use official Node.js image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package.json and install dependencies
COPY package-lock.json  package-lock.json
COPY package.json  package.json
RUN npm install --production

# Copy source code
COPY index.js  index.js
COPY . .

# Expose port (matches app port inside container)
EXPOSE 8000

# Start the app
CMD ["npm", "run" ,"dev"]
