const express = require("express");
const { connectToMongoDB } = require("./connect");
const urlRoute = require("./routes/url");
const Url = require('./models/url');

const app = express();
const PORT = 8001;

app.use(express.json());
app.use("/url", urlRoute);

app.get("/", (req, res) => {
  res.send("Shortener service is up");
});

app.get('/:shortId', async (req, res) => {
  try {
    const shortId = req.params.shortId;

    const entry = await Url.findOneAndUpdate(
      { shortId },
      {
        $push: {
          visitHistory: { timestamp: Date.now() }
        }
      },
      { new: true }
    );

    if (!entry) return res.status(404).send("Short URL not found");

    const redirectTo = entry.redirectURL;
    if (!redirectTo) return res.status(500).send("No redirect URL stored");

    return res.redirect(redirectTo);
  } catch (err) {
    return res.status(500).send("Server error");
  }
});

connectToMongoDB('mongodb://localhost:27017/short-url')
  .then(() => console.log('MongoDB Connected'));

app.listen(PORT, () => console.log(`Server Started PORT : ${PORT}`));
