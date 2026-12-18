const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const DRUPAL_API =
    "http://localhost:8080/jsonapi/node/basic_page";

app.get("/", (req, res) => {
    res.send("MCA Department Backend Running");
});

app.get("/api/pages", async (req, res) => {
    try {
        const response = await fetch(DRUPAL_API);

        if (!response.ok) {
            throw new Error(`Drupal HTTP ${response.status}`);
        }

        const result = await response.json();

        const pages = result.data.map(page => ({
            id: page.id,
            title: page.attributes.title,
            body: page.attributes.field_body?.processed || "",
            path: page.attributes.path?.alias || ""
        }));

        console.log("Pages fetched:", pages.length);

        res.json(pages);

    } catch (error) {
        console.error(error);
        console.error(error.cause);

        res.status(500).json({
            message: "Drupal connection failed",
            error: error.message,
            cause: error.cause?.message
        });
    }
});

app.listen(5000, "localhost", () => {
    console.log("NEW Backend running on port 5000");
});