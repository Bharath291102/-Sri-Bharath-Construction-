# Instructions to Download Brand Images

Since the images need to be downloaded and placed in the `assets/images/brands/` folder, here are the steps:

## Option 1: Manual Download

1. Visit the brand websites or use image search engines
2. Download the brand logos/images
3. Save them with the exact filenames listed in `assets/images/brands/README.md`
4. Place them in the `assets/images/brands/` folder

## Option 2: Using Python Script (if you have Python installed)

You can use this Python script to download images:

```python
import os
import requests
from urllib.parse import urlparse

# Image URLs mapping
image_urls = {
    # Cement
    'ultratech-cement.png': 'https://logos-world.net/wp-content/uploads/2021/02/UltraTech-Cement-Logo.png',
    'ambuja-cement.png': 'https://logos-world.net/wp-content/uploads/2021/02/Ambuja-Cement-Logo.png',
    'acc-cement.png': 'https://logos-world.net/wp-content/uploads/2021/02/ACC-Logo.png',
    'shree-cement.png': 'https://logos-world.net/wp-content/uploads/2021/02/Shree-Cement-Logo.png',
    'dalmia-cement.png': 'https://logos-world.net/wp-content/uploads/2021/02/Dalmia-Cement-Logo.png',
    'ramco-cement.png': 'https://logos-world.net/wp-content/uploads/2021/02/Ramco-Cement-Logo.png',
    'jsw-cement.png': 'https://logos-world.net/wp-content/uploads/2021/02/JSW-Cement-Logo.png',
    
    # Steel
    'tata-tmt.png': 'https://logos-world.net/wp-content/uploads/2020/04/Tata-Logo.png',
    'jsw-steel.png': 'https://logos-world.net/wp-content/uploads/2021/02/JSW-Steel-Logo.png',
    'sail-tmt.png': 'https://logos-world.net/wp-content/uploads/2021/02/SAIL-Logo.png',
    'kamdhenu-tmt.png': 'https://logos-world.net/wp-content/uploads/2021/02/Kamdhenu-Logo.png',
    'shyam-steel.png': 'https://logos-world.net/wp-content/uploads/2021/02/Shyam-Steel-Logo.png',
    'jindal-steel.png': 'https://logos-world.net/wp-content/uploads/2021/02/Jindal-Steel-Logo.png',
    
    # Wiring
    'polycab-wires.png': 'https://logos-world.net/wp-content/uploads/2021/02/Polycab-Logo.png',
    'havells-wires.png': 'https://logos-world.net/wp-content/uploads/2021/02/Havells-Logo.png',
    'finolex-wires.png': 'https://logos-world.net/wp-content/uploads/2021/02/Finolex-Logo.png',
    'anchor-wires.png': 'https://logos-world.net/wp-content/uploads/2021/02/Anchor-Logo.png',
    'rr-kabel.png': 'https://logos-world.net/wp-content/uploads/2021/02/RR-Kabel-Logo.png',
    'vguard-wires.png': 'https://logos-world.net/wp-content/uploads/2021/02/V-Guard-Logo.png',
    
    # Plumbing
    'finolex-pipes.png': 'https://logos-world.net/wp-content/uploads/2021/02/Finolex-Logo.png',
    'astral-pipes.png': 'https://logos-world.net/wp-content/uploads/2021/02/Astral-Logo.png',
    'supreme-pipes.png': 'https://logos-world.net/wp-content/uploads/2021/02/Supreme-Logo.png',
    'prince-pipes.png': 'https://logos-world.net/wp-content/uploads/2021/02/Prince-Logo.png',
    'ashirvad-pipes.png': 'https://logos-world.net/wp-content/uploads/2021/02/Ashirvad-Logo.png',
    
    # Putty
    'asian-paints-putty.png': 'https://logos-world.net/wp-content/uploads/2021/02/Asian-Paints-Logo.png',
    'berger-putty.png': 'https://logos-world.net/wp-content/uploads/2021/02/Berger-Paints-Logo.png',
    'nerolac-putty.png': 'https://logos-world.net/wp-content/uploads/2021/02/Nerolac-Logo.png',
    'indigo-paints-putty.png': 'https://logos-world.net/wp-content/uploads/2021/02/Indigo-Paints-Logo.png',
    
    # Paint
    'asian-paints.png': 'https://logos-world.net/wp-content/uploads/2021/02/Asian-Paints-Logo.png',
    'berger-paints.png': 'https://logos-world.net/wp-content/uploads/2021/02/Berger-Paints-Logo.png',
    'nerolac-paints.png': 'https://logos-world.net/wp-content/uploads/2021/02/Nerolac-Logo.png',
    'indigo-paints.png': 'https://logos-world.net/wp-content/uploads/2021/02/Indigo-Paints-Logo.png',
    'dulux-paints.png': 'https://logos-world.net/wp-content/uploads/2021/02/Dulux-Logo.png',
    
    # Doors
    'century-doors.png': 'https://logos-world.net/wp-content/uploads/2021/02/Century-Logo.png',
    'greenply-doors.png': 'https://logos-world.net/wp-content/uploads/2021/02/Greenply-Logo.png',
    'merino-doors.png': 'https://logos-world.net/wp-content/uploads/2021/02/Merino-Logo.png',
    'godrej-doors.png': 'https://logos-world.net/wp-content/uploads/2021/02/Godrej-Logo.png',
}

# Create directory if it doesn't exist
os.makedirs('assets/images/brands', exist_ok=True)

# Download images
for filename, url in image_urls.items():
    try:
        response = requests.get(url)
        if response.status_code == 200:
            filepath = os.path.join('assets/images/brands', filename)
            with open(filepath, 'wb') as f:
                f.write(response.content)
            print(f'Downloaded: {filename}')
        else:
            print(f'Failed to download {filename}: Status {response.status_code}')
    except Exception as e:
        print(f'Error downloading {filename}: {str(e)}')

print('Download complete!')
```

**Note:** For brick and window images, you'll need to download appropriate product images from stock photo sites or take your own photos.

## Option 3: Use Placeholder Images

For now, you can use placeholder images until you get the actual brand logos. The code will show a fallback SVG if images are missing.

