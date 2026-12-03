
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const imageFolder = path.join(__dirname, "images");

app.use(express.static("public"));
app.use("/images", express.static(imageFolder));

app.get("/api/images", (req, res) => {
    const extensions = [".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp"];

    const images = fs.readdirSync(imageFolder)
        .filter(file => extensions.includes(path.extname(file).toLowerCase()))
        .map(file => ({
            name: file,
            url: "/images/" + encodeURIComponent(file)
        }));

    res.json(images);
});

app.listen(PORT, () => {
    console.log(`Image Wall running at http://localhost:${PORT}`);
});
