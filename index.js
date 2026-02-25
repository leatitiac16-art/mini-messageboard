require ("dotenv").config();

const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
const path = require("node:path");

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(helmet({ contentSecurityPolicy: false }));
app.use(morgan("dev"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extend: true }));

const indexRouter = require("./routes/indexRouter");
app.use("/", indexRouter);

app.use((req, res) => {
    res.status(404).send("Page non trouvée");
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send("Erreur serveur");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Serveur actif sur http://localhost:${PORT}`);
});