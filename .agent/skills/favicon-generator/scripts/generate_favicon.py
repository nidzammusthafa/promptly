import sys
import os
from PIL import Image

def generate_favicon(source_path, output_dir):
    """
    Generates a favicon.ico from a source image.
    Includes sizes: 16x16, 32x32, 48x48, 64x64.
    """
    if not os.path.exists(source_path):
        print(f"Error: Source file '{source_path}' not found.")
        sys.exit(1)

    if not os.path.exists(output_dir):
        os.makedirs(output_dir)

    try:
        img = Image.open(source_path)
        output_path = os.path.join(output_dir, "favicon.ico")
        
        # Prepare icon sizes
        sizes = [(16, 16), (32, 32), (48, 48), (64, 64)]
        
        # Save as ICO
        img.save(output_path, format='ICO', sizes=sizes)
        print(f"Success: Favicon generated at '{output_path}'")
        
    except Exception as e:
        print(f"Error generating favicon: {e}")
        sys.exit(1)

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python generate_favicon.py <source_image_path> <output_directory>")
        sys.exit(1)

    source = sys.argv[1]
    output = sys.argv[2]
    
    generate_favicon(source, output)
