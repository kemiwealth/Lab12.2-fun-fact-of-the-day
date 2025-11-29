const express = require("express");
const axios = require("axios");

const app = express();

const PORT = 3000;

app.get("/api/fun-fact", async (req, res) => {
  try {
    const response = await axios.get(
      "https://uselessfacts.jsph.pl/api/v2/facts/random"
    );
    const funFact = response.data.text;
    res.status(201).json({ fact: funFact });
  } catch (error) {
    if (error.response) {
      console.error("API Error:", error.response.status, error.response.data);
      res
        .status(error.response.status)
        .json({ message: "Error fetching data from external API." });
    } else {
      console.error("Network Error:", error.message);
      res.status(500).json({ message: "A network error occured." });
    }
  }
});

app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});