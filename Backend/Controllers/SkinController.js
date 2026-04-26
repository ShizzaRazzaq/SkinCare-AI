// Backend/Controllers/SkinController.js

// ----- Feature 1: Analyze Skin Type (rule-based placeholder) -----
const analyzeSkinTypeHandler = async (req, res) => {
  try {
    const { answers } = req.body;
    let skinType = "Unknown";

    if (answers) {
      if (answers.oiliness > 7) skinType = "Oily";
      else if (answers.dryness > 7) skinType = "Dry";
      else skinType = "Combination";
    }

    return res.status(200).json({
      success: true,
      message: "Skin type analyzed successfully",
      data: { skinType }
    });
  } catch (error) {
    console.error("Error analyzing skin type:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// ----- Feature 2: Identify Skin Problem (NO ML here; image saved + simple rules) -----
const identifySkinProblemHandler = async (req, res) => {
  try {
    const imagePath = req.file ? req.file.path : null;

    if (!imagePath) {
      return res.status(400).json({ success: false, message: "No image uploaded" });
    }

    // optional "symptoms" can be sent as JSON string or array
    let symptoms = [];
    if (req.body.symptoms) {
      try {
        symptoms = Array.isArray(req.body.symptoms)
          ? req.body.symptoms
          : JSON.parse(req.body.symptoms);
      } catch {
        symptoms = String(req.body.symptoms).split(",").map(s => s.trim()).filter(Boolean);
      }
    }

    // simple placeholder logic
    let detectedProblem = "No problem detected";
    const s = symptoms.map(x => x.toLowerCase());

    if (s.includes("redness") && s.includes("swelling")) detectedProblem = "Possible allergic reaction";
    else if (s.includes("dry patches") || s.includes("flaky")) detectedProblem = "Dry skin / Eczema";
    else if (s.includes("acne") || s.includes("pimples")) detectedProblem = "Acne / Pimples";
    else if (s.length) detectedProblem = "General skin irritation";

    return res.status(200).json({
      success: true,
      message: "Skin problem saved (analysis can be done on client)",
      data: {
        detectedProblem,
        imagePath,
        // client-side can send predictions later if you want to store them
        predictions: null
      }
    });
  } catch (error) {
    console.error("Error identifying skin problem:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { analyzeSkinTypeHandler, identifySkinProblemHandler };
