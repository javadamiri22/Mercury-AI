require("dotenv").config();

async function main() {
  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
        process.env.GEMINI_API_KEY,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: "Say only: Mercury AI is working.",
                },
              ],
            },
          ],
        }),
      }
    );

    console.log("HTTP STATUS:", response.status);

    const text = await response.text();

    console.log(text);

  } catch (err) {
    console.error(err);
  }
}

main();