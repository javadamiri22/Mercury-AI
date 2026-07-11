import { useState } from "react";
import axios from "axios";

function App() {
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [city, setCity] = useState("");

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzeProduct = async () => {
    console.log("🔥 BUTTON CLICKED");

    if (!productName || !price || !city) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      console.log("📡 Sending request...");

      const response = await axios.post(
        "http://localhost:3001/api/analyze",
        {
          product_name: productName,
          price: Number(price),
          city: city,
        }
      );

      console.log("✅ RESPONSE:", response.data);

      setResult(response.data.data);

    } catch (error) {
      console.log("❌ ERROR FULL:", error);

      alert("API ERROR - check backend");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-xl">

        <h1 className="text-3xl font-bold text-center">
          Mercury AI
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          AI Marketplace Analyzer
        </p>

        <div className="space-y-4">

          <input
            className="w-full border rounded-lg p-3"
            placeholder="Product Name"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />

          <input
            className="w-full border rounded-lg p-3"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <input
            className="w-full border rounded-lg p-3"
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button
            onClick={analyzeProduct}
            className="w-full bg-blue-600 text-white rounded-lg p-3 hover:bg-blue-700"
          >
            {loading ? "Analyzing..." : "Analyze Product"}
          </button>

        </div>

        {result && (
          <div className="mt-8 border-t pt-6">
            <h2 className="text-xl font-bold mb-4">
              Result
            </h2>

            <pre className="bg-slate-100 p-3 rounded-lg text-sm overflow-auto">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;