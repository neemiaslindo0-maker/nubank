import { Jimp } from "jimp";

async function processImage(filename) {
    console.log("Processing", filename);
    try {
        const image = await Jimp.read(filename);
        image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
            const r = this.bitmap.data[idx + 0];
            const g = this.bitmap.data[idx + 1];
            const b = this.bitmap.data[idx + 2];
            
            // Remove white pixels and some anti-aliased grayish white near edges
            if (r > 235 && g > 235 && b > 235) {
                this.bitmap.data[idx + 3] = 0; // Set alpha to 0
            }
        });
        await image.write(filename);
        console.log("Saved", filename);
    } catch(err) {
        console.error("Error processing", filename, err.message);
    }
}

async function run() {
    await processImage("./public/card-business.png");
    await processImage("./public/card-ultravioleta.png");
    console.log("Done");
}

run();
