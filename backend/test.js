// test.js

const url = "https://mlietproject-1.onrender.com/predict";

const data = {
  user_id: "USER002",
  timestamp: "2025-11-08T14:00:00",
  temperature: 55,
  day_of_week: 5,
  time_of_the_day: "night",
  weather_conditions: "sunny",
  frequency_crossing: 30
};

async function sendPrediction() {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    console.log("Status Code:", response.status);
    if (!response.ok) {
      const text = await response.text();
      throw new Error(HTTP error! status: ${response.status}\nResponse: ${text});
    }

    const result = await response.json();
    console.log("✅ Prediction Result:", result);
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

sendPrediction();