const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.use(express.json());

const DRUPAL_API = process.env.DRUPAL_API ||
    "http://localhost:8080/jsonapi/node/basic_page";

app.get("/", (req, res) => {
    res.send("MCA Department Backend Running");
});

app.get("/api/pages", async (req, res) => {
    try {
        const response = await fetch(DRUPAL_API);

        if (!response.ok) {
            throw new Error("Drupal API failed");
        }

        const result = await response.json();

        const pages = result.data.map(page => ({
            id: page.id,
            title: page.attributes.title,
            body: page.attributes.field_body?.processed || "",
            path: page.attributes.path?.alias || ""
        }));

        res.json(pages);

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Unable to fetch Drupal content"
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Backend running on port ${PORT}`);
});