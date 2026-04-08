#!/bin/bash

# Generate favicons from logo
# This script creates all required favicon sizes from the original logo

LOGO_PATH="public/orignal-logo.PNG"
OUTPUT_DIR="public"

echo "Generating favicons from logo..."

# Check if logo exists
if [ ! -f "$LOGO_PATH" ]; then
    echo "Error: Logo file not found at $LOGO_PATH"
    exit 1
fi

# Create favicon.ico (using the logo directly for now)
cp "$LOGO_PATH" "$OUTPUT_DIR/favicon.ico"

# Generate PNG favicons using sips (macOS built-in tool)
if command -v sips &> /dev/null; then
    echo "Generating PNG favicons using sips..."
    
    # 16x16
    sips -z 16 16 "$LOGO_PATH" --out "$OUTPUT_DIR/favicon-16x16.png" 2>/dev/null
    
    # 32x32
    sips -z 32 32 "$LOGO_PATH" --out "$OUTPUT_DIR/favicon-32x32.png" 2>/dev/null
    
    # 180x180 (Apple touch icon)
    sips -z 180 180 "$LOGO_PATH" --out "$OUTPUT_DIR/apple-touch-icon.png" 2>/dev/null
    
    # 192x192
    sips -z 192 192 "$LOGO_PATH" --out "$OUTPUT_DIR/favicon-192x192.png" 2>/dev/null
    
    # 512x512
    sips -z 512 512 "$LOGO_PATH" --out "$OUTPUT_DIR/favicon-512x512.png" 2>/dev/null
    
    echo "Favicons generated successfully!"
else
    echo "sips not found. Please install ImageMagick or use an online favicon generator."
    echo "You can use: https://realfavicongenerator.net/"
    echo "Upload: $LOGO_PATH"
fi

