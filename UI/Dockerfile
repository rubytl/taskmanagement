FROM node:24-alpine AS build
WORKDIR /app

# Copy package files
COPY package.json yarn.lock* ./

# Install dependencies
RUN yarn install --frozen-lockfile

# Copy source files
COPY . .

# Build argument for API URL (defaults to http://localhost:64520)
ARG VITE_API_BASE_URL=http://localhost:64520
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

# Build the application
RUN yarn run build

# Production stage
FROM nginx:stable-alpine

# Copy built files
COPY --from=build /app/dist /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]

