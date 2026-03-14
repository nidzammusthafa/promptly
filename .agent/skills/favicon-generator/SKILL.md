---
name: favicon-generator
description: Generates high-quality favicons (.ico) from source images using Pillow. Use when the user needs to create or update a website's favicon.
---

# Favicon Generator Skill

This skill provides a simple, automated way to generate `.ico` files from source images (PNG, JPG, SVG) using Python and the Pillow library. It ensures the favicon includes multiple standard sizes (16x16, 32x32, 48x48, 64x64) for optimal display across browsers and devices.

## When to use this skill

- When the user asks to "create a favicon".
- When you need to generate a `favicon.ico` from a logo file.
- When updating branding assets for a web project.

## Workflow

1.  **Prepare Source Image**: Ensure you have a high-resolution source image (square aspect ratio recommended, e.g., 512x512 PNG).
2.  **Run Generator**: Execute the Python script targeting your source image.
    ```bash
    python .agent/skills/favicon-generator/scripts/generate_favicon.py <path_to_source_image> <output_directory>
    ```
3.  **Verify Output**: Check the output directory for the generated `favicon.ico`.

## Dependencies

- Python 3.x
- Pillow (`pip install Pillow`)

## Instructions

### Generating a Favicon

Run the script from the project root:

```bash
# Example: Generate favicon from logo.png and save to public/
python .agent/skills/favicon-generator/scripts/generate_favicon.py "path/to/logo.png" "public/"
```

### Script Details

The script performs the following:

1.  Loads the source image.
2.  Resizes it to standard icon sizes: 16x16, 32x32, 48x48, 64x64.
3.  Saves the result as a multi-resolution `.ico` file.
