/**
 * Node.js script to download brand images automatically
 * Run: node download_images.js
 */

const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Image URLs mapping - Using multiple sources for better success rate
const imageUrls = {
    // Cement Brands - Using logo APIs as primary source
    'ultratech-cement.png': 'https://logo.clearbit.com/ultratechcement.com',
    'ambuja-cement.png': 'https://logo.clearbit.com/ambujacement.com',
    'acc-cement.png': 'https://logo.clearbit.com/acclimited.com',
    'shree-cement.png': 'https://logo.clearbit.com/shreecement.com',
    'dalmia-cement.png': 'https://logo.clearbit.com/dalmiabharat.com',
    'ramco-cement.png': 'https://logo.clearbit.com/ramcocements.in',
    'jsw-cement.png': 'https://logo.clearbit.com/jsw.in',
    
    // Steel Brands
    'tata-tmt.png': 'https://logo.clearbit.com/tata.com',
    'jsw-steel.png': 'https://logo.clearbit.com/jsw.in',
    'sail-tmt.png': 'https://logo.clearbit.com/sail.co.in',
    'kamdhenu-tmt.png': 'https://logo.clearbit.com/kamdhenu.com',
    'shyam-steel.png': 'https://logo.clearbit.com/shyamsteel.com',
    'jindal-steel.png': 'https://logo.clearbit.com/jindalsteel.com',
    
    // Wiring Brands
    'polycab-wires.png': 'https://logo.clearbit.com/polycab.com',
    'havells-wires.png': 'https://logo.clearbit.com/havells.com',
    'finolex-wires.png': 'https://logo.clearbit.com/finolex.com',
    'anchor-wires.png': 'https://logo.clearbit.com/anchorgroup.com',
    'rr-kabel.png': 'https://logo.clearbit.com/rrkabel.com',
    'vguard-wires.png': 'https://logo.clearbit.com/vguard.in',
    
    // Plumbing Brands
    'finolex-pipes.png': 'https://logo.clearbit.com/finolex.com',
    'astral-pipes.png': 'https://logo.clearbit.com/astralpipe.com',
    'supreme-pipes.png': 'https://api.faviconkit.com/supremepipes.com/144',
    'prince-pipes.png': 'https://logo.clearbit.com/princepipes.com',
    'ashirvad-pipes.png': 'https://logo.clearbit.com/ashirvad.com',
    
    // Putty Brands
    'asian-paints-putty.png': 'https://logo.clearbit.com/asianpaints.com',
    'berger-putty.png': 'https://logo.clearbit.com/bergerpaints.com',
    'nerolac-putty.png': 'https://logo.clearbit.com/nerolac.com',
    'indigo-paints-putty.png': 'https://logo.clearbit.com/indigopaints.com',
    
    // Paint Brands
    'asian-paints.png': 'https://logo.clearbit.com/asianpaints.com',
    'berger-paints.png': 'https://logo.clearbit.com/bergerpaints.com',
    'nerolac-paints.png': 'https://logo.clearbit.com/nerolac.com',
    'indigo-paints.png': 'https://logo.clearbit.com/indigopaints.com',
    'dulux-paints.png': 'https://logo.clearbit.com/dulux.in',
    
    // Door Brands - using logo APIs as primary source
    'century-doors.png': 'https://logo.clearbit.com/centuryply.com',
    'greenply-doors.png': 'https://logo.clearbit.com/greenply.com',
    'merino-doors.png': 'https://logo.clearbit.com/merinolaminates.com',
    'godrej-doors.png': 'https://logo.clearbit.com/godrej.com',
    
    // Brick Types (Product Images)
    'red-clay-bricks.jpg': 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop&q=80',
    'flyash-bricks.jpg': 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop&q=80',
    'hollow-bricks.jpg': 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop&q=80',
    'concrete-blocks.jpg': 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop&q=80',
    
    // Window Types (Product Images)
    'fenesta-windows.jpg': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&q=80',
    'veka-windows.jpg': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&q=80',
    'rehau-windows.jpg': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&q=80',
    'aluminum-windows.jpg': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&q=80',
    
    // Door Types (Product Images)
    'wooden-doors.jpg': 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&h=300&fit=crop&q=80',
};

// Create output directory
const outputDir = path.join(__dirname, 'assets', 'images', 'brands');
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// Alternative URL sources - try multiple sources
const getAlternativeUrls = (brandName, filename) => {
    // For product images (bricks, windows, wooden-doors), don't use logo APIs
    if (filename.includes('bricks') || filename.includes('windows') || filename === 'wooden-doors.jpg') {
        return []; // Only use the primary URL for product images
    }
    
    // For door brands, try multiple logo sources
    if (filename.includes('doors.png')) {
        const domain = brandName.toLowerCase().replace(/\s+/g, '').replace('doors', '');
        return [
            `https://api.faviconkit.com/${domain}.com/144`,
            `https://www.google.com/s2/favicons?domain=${domain}.com&sz=256`,
        ];
    }
    
    // Extract domain from brand name
    const domainMap = {
        'ultratech cement': 'ultratechcement',
        'ambuja cement': 'ambujacement',
        'acc cement': 'acclimited',
        'shree cement': 'shreecement',
        'dalmia cement': 'dalmiabharat',
        'ramco cement': 'ramcocements',
        'jsw cement': 'jsw',
        'tata tmt': 'tata',
        'jsw steel': 'jsw',
        'sail tmt': 'sail',
        'kamdhenu tmt': 'kamdhenu',
        'shyam steel': 'shyamsteel',
        'jindal steel': 'jindalsteel',
        'polycab wires': 'polycab',
        'havells wires': 'havells',
        'finolex wires': 'finolex',
        'anchor wires': 'anchorgroup',
        'rr kabel': 'rrkabel',
        'vguard wires': 'vguard',
        'finolex pipes': 'finolex',
        'astral pipes': 'astralpipe',
        'supreme pipes': 'supremepipes',
        'prince pipes': 'princepipes',
        'ashirvad pipes': 'ashirvad',
        'asian paints putty': 'asianpaints',
        'berger putty': 'bergerpaints',
        'nerolac putty': 'nerolac',
        'indigo paints putty': 'indigopaints',
        'asian paints': 'asianpaints',
        'berger paints': 'bergerpaints',
        'nerolac paints': 'nerolac',
        'indigo paints': 'indigopaints',
        'dulux paints': 'dulux',
    };
    
    const domain = domainMap[brandName.toLowerCase()] || brandName.toLowerCase().replace(/\s+/g, '');
    return [
        `https://api.faviconkit.com/${domain}.com/144`,
        `https://www.google.com/s2/favicons?domain=${domain}.com&sz=256`,
        `https://logo.clearbit.com/${domain}.com`,
    ];
};

// Download function with fallback URLs
function downloadImage(filename, primaryUrl) {
    return new Promise((resolve, reject) => {
        const filepath = path.join(outputDir, filename);
        
        // Extract brand name from filename
        const brandName = filename.replace(/\.(png|jpg)$/, '').replace(/-/g, ' ');
        const alternativeUrls = getAlternativeUrls(brandName, filename);
        const allUrls = [primaryUrl, ...alternativeUrls];
        
        let currentUrlIndex = 0;
        
        const tryDownload = (url) => {
            const protocol = url.startsWith('https') ? https : http;
            
            const options = {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                    'Accept': 'image/webp,image/apng,image/*,*/*;q=0.8',
                    'Accept-Language': 'en-US,en;q=0.9',
                    'Referer': url.includes('unsplash.com') ? 'https://unsplash.com/' : 'https://www.google.com/'
                },
                timeout: 15000
            };
            
            const req = protocol.get(url, options, (response) => {
                if (response.statusCode === 200 && response.headers['content-type'] && response.headers['content-type'].startsWith('image/')) {
                    let data = Buffer.alloc(0);
                    response.on('data', (chunk) => {
                        data = Buffer.concat([data, chunk]);
                    });
                    response.on('end', () => {
                        // Only save if file is larger than 200 bytes (to avoid error pages, but allow small logos)
                        if (data.length > 200) {
                            try {
                                fs.writeFileSync(filepath, data);
                                // Verify file was actually written
                                if (fs.existsSync(filepath) && fs.statSync(filepath).size > 0) {
                                    const fileSizeKB = (data.length / 1024).toFixed(1);
                                    resolve({ success: true, size: fileSizeKB, url: url });
                                } else {
                                    throw new Error('File was not written properly');
                                }
                            } catch (writeError) {
                                console.error(`Error writing file ${filename}:`, writeError.message);
                                if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
                                currentUrlIndex++;
                                if (currentUrlIndex < allUrls.length) {
                                    tryDownload(allUrls[currentUrlIndex]);
                                } else {
                                    reject(new Error(`Write error: ${writeError.message}`));
                                }
                            }
                        } else {
                            if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
                            // Try next URL
                            currentUrlIndex++;
                            if (currentUrlIndex < allUrls.length) {
                                tryDownload(allUrls[currentUrlIndex]);
                            } else {
                                reject(new Error(`File too small (${data.length} bytes) - All URLs failed`));
                            }
                        }
                    });
                } else if (response.statusCode === 301 || response.statusCode === 302) {
                    if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
                    tryDownload(response.headers.location);
                } else {
                    if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
                    // Try next URL
                    currentUrlIndex++;
                    if (currentUrlIndex < allUrls.length) {
                        tryDownload(allUrls[currentUrlIndex]);
                    } else {
                        reject(new Error(`HTTP ${response.statusCode} - All URLs failed`));
                    }
                }
            });
            
            req.on('error', (err) => {
                if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
                currentUrlIndex++;
                if (currentUrlIndex < allUrls.length) {
                    tryDownload(allUrls[currentUrlIndex]);
                } else {
                    reject(err);
                }
            });
            
            req.setTimeout(15000, () => {
                req.destroy();
                if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
                currentUrlIndex++;
                if (currentUrlIndex < allUrls.length) {
                    tryDownload(allUrls[currentUrlIndex]);
                } else {
                    reject(new Error('Timeout - All URLs failed'));
                }
            });
        };
        
        tryDownload(allUrls[0]);
    });
}

// Main download process
async function downloadAll() {
    console.log(`Downloading images to ${outputDir}...\n`);
    
    const entries = Object.entries(imageUrls);
    let successCount = 0;
    let failedCount = 0;
    
    for (let i = 0; i < entries.length; i++) {
        const [filename, url] = entries[i];
        process.stdout.write(`[${i + 1}/${entries.length}] Downloading ${filename}... `);
        
        try {
            const result = await downloadImage(filename, url);
            console.log(`✓ (${result.size} KB)`);
            successCount++;
            
            // Small delay between downloads
            await new Promise(resolve => setTimeout(resolve, 300));
        } catch (error) {
            console.log(`✗ Failed: ${error.message}`);
            failedCount++;
        }
    }
    
    console.log('\n' + '='.repeat(50));
    console.log('Download complete!');
    console.log(`Successfully downloaded: ${successCount} images`);
    console.log(`Failed: ${failedCount} images`);
    if (failedCount === 0) {
        console.log('\n✓ All images downloaded successfully!');
    }
}

// Run the download
downloadAll().catch(console.error);

