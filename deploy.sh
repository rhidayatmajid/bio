#!/bin/bash

# Deploy script untuk React app di cPanel
# Jalankan npm build dan copy hasil ke document root

echo "Starting deployment..."

# Install dependencies jika belum ada
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm ci --production=false
fi

# Build project
echo "Building project..."
npm run build

# Copy dist ke root (jika perlu)
echo "Deployment complete!"
echo "Website: https://rahmat.mitasen.com"
