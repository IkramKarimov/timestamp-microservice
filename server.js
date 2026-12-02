import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line

// Do not change code below this line

const PORT = 8000;

app.get('/api{/:date}', (req, res) => {
  const { date } = req.params;
  if (!date) {
    const currentDate = new Date();
    res.json({
      unix: currentDate.getTime(),
      utc: currentDate.toUTCString()
    })
  } else {
    const parseDate = isNaN(Number(date)) ? new Date(date).getTime() : Number(date);
    if (isNaN(parseDate.toString())) {
      res.json({ error: "Invalid Date" });
    } else {
      res.json({
        unix: parseDate,
        utc: new Date(parseDate).toUTCString()
      });
    }
  }
});

const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
