"""
Script to download brand images from URLs and save them locally
Run this script to download all brand images to assets/images/brands/
"""

import os
import requests
from urllib.parse import urlparse

# Image URLs mapping - all brand logos
image_urls = {
    # Cement Brands
    'ultratech-cement.png': 'https://logos-world.net/wp-content/uploads/2021/02/UltraTech-Cement-Logo.png',
    'ambuja-cement.png': 'https://logos-world.net/wp-content/uploads/2021/02/Ambuja-Cement-Logo.png',
    'acc-cement.png': 'https://logos-world.net/wp-content/uploads/2021/02/ACC-Logo.png',
    'shree-cement.png': 'https://logos-world.net/wp-content/uploads/2021/02/Shree-Cement-Logo.png',
    'dalmia-cement.png': 'https://logos-world.net/wp-content/uploads/2021/02/Dalmia-Cement-Logo.png',
    'ramco-cement.png': 'https://logos-world.net/wp-content/uploads/2021/02/Ramco-Cement-Logo.png',
    'jsw-cement.png': 'https://logos-world.net/wp-content/uploads/2021/02/JSW-Cement-Logo.png',
    
    # Steel Brands
    'tata-tmt.png': 'https://logos-world.net/wp-content/uploads/2020/04/Tata-Logo.png',
    'jsw-steel.png': 'https://logos-world.net/wp-content/uploads/2021/02/JSW-Steel-Logo.png',
    'sail-tmt.png': 'https://logos-world.net/wp-content/uploads/2021/02/SAIL-Logo.png',
    'kamdhenu-tmt.png': 'https://logos-world.net/wp-content/uploads/2021/02/Kamdhenu-Logo.png',
    'shyam-steel.png': 'https://logos-world.net/wp-content/uploads/2021/02/Shyam-Steel-Logo.png',
    'jindal-steel.png': 'https://logos-world.net/wp-content/uploads/2021/02/Jindal-Steel-Logo.png',
    
    # Wiring Brands
    'polycab-wires.png': 'https://logos-world.net/wp-content/uploads/2021/02/Polycab-Logo.png',
    'havells-wires.png': 'https://logos-world.net/wp-content/uploads/2021/02/Havells-Logo.png',
    'finolex-wires.png': 'https://logos-world.net/wp-content/uploads/2021/02/Finolex-Logo.png',
    'anchor-wires.png': 'https://logos-world.net/wp-content/uploads/2021/02/Anchor-Logo.png',
    'rr-kabel.png': 'https://logos-world.net/wp-content/uploads/2021/02/RR-Kabel-Logo.png',
    'vguard-wires.png': 'https://logos-world.net/wp-content/uploads/2021/02/V-Guard-Logo.png',
    
    # Plumbing Brands
    'finolex-pipes.png': 'https://logos-world.net/wp-content/uploads/2021/02/Finolex-Logo.png',
    'astral-pipes.png': 'https://logos-world.net/wp-content/uploads/2021/02/Astral-Logo.png',
    'supreme-pipes.png': 'https://logos-world.net/wp-content/uploads/2021/02/Supreme-Logo.png',
    'prince-pipes.png': 'https://logos-world.net/wp-content/uploads/2021/02/Prince-Logo.png',
    'ashirvad-pipes.png': 'https://logos-world.net/wp-content/uploads/2021/02/Ashirvad-Logo.png',
    
    # Putty Brands
    'asian-paints-putty.png': 'https://logos-world.net/wp-content/uploads/2021/02/Asian-Paints-Logo.png',
    'berger-putty.png': 'https://logos-world.net/wp-content/uploads/2021/02/Berger-Paints-Logo.png',
    'nerolac-putty.png': 'https://logos-world.net/wp-content/uploads/2021/02/Nerolac-Logo.png',
    'indigo-paints-putty.png': 'https://logos-world.net/wp-content/uploads/2021/02/Indigo-Paints-Logo.png',
    
    # Paint Brands
    'asian-paints.png': 'https://logos-world.net/wp-content/uploads/2021/02/Asian-Paints-Logo.png',
    'berger-paints.png': 'https://logos-world.net/wp-content/uploads/2021/02/Berger-Paints-Logo.png',
    'nerolac-paints.png': 'https://logos-world.net/wp-content/uploads/2021/02/Nerolac-Logo.png',
    'indigo-paints.png': 'https://logos-world.net/wp-content/uploads/2021/02/Indigo-Paints-Logo.png',
    'dulux-paints.png': 'https://logos-world.net/wp-content/uploads/2021/02/Dulux-Logo.png',
    
    # Door Brands
    'century-doors.png': 'https://logos-world.net/wp-content/uploads/2021/02/Century-Logo.png',
    'greenply-doors.png': 'https://logos-world.net/wp-content/uploads/2021/02/Greenply-Logo.png',
    'merino-doors.png': 'https://logos-world.net/wp-content/uploads/2021/02/Merino-Logo.png',
    'godrej-doors.png': 'https://logos-world.net/wp-content/uploads/2021/02/Godrej-Logo.png',
}

# Create directory if it doesn't exist
output_dir = 'assets/images/brands'
os.makedirs(output_dir, exist_ok=True)

print(f'Downloading images to {output_dir}...\n')

# Download images
success_count = 0
failed_count = 0

for filename, url in image_urls.items():
    try:
        print(f'Downloading {filename}...', end=' ')
        response = requests.get(url, timeout=10, headers={
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        })
        
        if response.status_code == 200:
            filepath = os.path.join(output_dir, filename)
            with open(filepath, 'wb') as f:
                f.write(response.content)
            file_size = os.path.getsize(filepath) / 1024  # Size in KB
            print(f'✓ ({file_size:.1f} KB)')
            success_count += 1
        else:
            print(f'✗ Failed (Status {response.status_code})')
            failed_count += 1
    except Exception as e:
        print(f'✗ Error: {str(e)}')
        failed_count += 1

print(f'\n{"="*50}')
print(f'Download complete!')
print(f'Successfully downloaded: {success_count} images')
print(f'Failed: {failed_count} images')
print(f'\nNote: Brick and window product images need to be downloaded manually')
print(f'from stock photo sites or use your own product photos.')

