const { Router } = require("express");
const indexRouter = Router();
const db = require("../db");

indexRouter.get("/", async (req, res, next) => {
  try {
    const messages = await db.getMessages();
    res.render("index", { title: "Mini Messageboard", messages: messages });
  } catch (err) {
    next(err);
  }
});

indexRouter.get("/new", (req, res) => {
  res.render("form");
});

indexRouter.post("/new", async (req, res, next) => {
  try {
    const { messageText, messageUser } = req.body;
    await db.addMessage(messageText, messageUser);
    res.redirect("/");
  } catch (err) {
    next(err);
  }
});

indexRouter.get("/messages/:id", async (req, res, next) => {
  try {
    const message = await db.getMessageById(req.params.id);
    if (!message) {
      return res.status(404).send("Message non trouvé");
    }
    res.render("messages", { message: message });
  } catch (err) {
    next(err);
  }
});

module.exports = indexRouter;