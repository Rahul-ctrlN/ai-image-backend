import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const FREEPIK_API_KEY = process.env.FREEPIK_API_KEY;

app.post("/generate", async (req, res) => {
  const { prompt } = req.body;

  try {
    const jobRes = await fetch("https://api.freepik.com/v1/ai/text-to-image", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Freepik-API-Key": FREEPIK_API_KEY
      },
      body: JSON.stringify({
        prompt,
        width: 512,
        height: 512
      })
    });

    const jobData = await jobRes.json();
    const jobId = jobData.id;

    let imageUrl = null;

    for (let i = 0; i < 10; i++) {
      await new Promise(r => setTimeout(r, 2000));

      const resultRes = await fetch(
        `https://api.freepik.com/v1/ai/text-to-image/${jobId}`,
        {
          headers: {
            "X-Freepik-API-Key": FPSXac3dca07d0108134295d660025dc6218
          }
        }
      );

      const resultData = await resultRes.json();

      if (resultData.status === "completed") {
        imageUrl = resultData.result.url;
        break;
      }
    }

    if (!imageUrl) {
      return res.status(500).json({ error: "Generation timeout" });
    }

    res.json({ imageUrl });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Backend running on port 3000");
});
