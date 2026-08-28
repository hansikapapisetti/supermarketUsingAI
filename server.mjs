import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Stop the server if the Gemini key is missing.
if (!process.env.GEMINI_API_KEY) {
    console.error(
        "ERROR: GEMINI_API_KEY is missing from your .env file."
    );
    process.exit(1);
}

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

// Allow the server to receive JSON from script.js.
app.use(express.json({ limit: "100kb" }));

// Serve planner.html, script.js, style.css, and your other website files.
app.use(express.static("."));

app.post("/api/meal-plan", async (req, res) => {
    try {
        const {
            meal,
            servings,
            budget,
            preference,
            products
        } = req.body;

        // Validate the meal request.
        if (
            typeof meal !== "string" ||
            meal.trim().length === 0
        ) {
            return res.status(400).json({
                error: "Please enter a meal."
            });
        }

        // Validate the product catalog.
        if (!Array.isArray(products) || products.length === 0) {
            return res.status(400).json({
                error: "The product catalog is missing."
            });
        }

        const servingCount = Math.max(
            1,
            Math.min(20, Number(servings) || 1)
        );

        const maximumBudget = Math.max(
            1,
            Number(budget) || 25
        );

        const dietaryPreference =
            typeof preference === "string" &&
                preference.trim() !== ""
                ? preference.trim()
                : "No dietary preference";

        // Clean the product information before sending it to Gemini.
        const availableProducts = products
            .slice(0, 100)
            .map(product => ({
                id: Number(product.id),
                name: String(product.name || "").slice(0, 100),
                price: Number(product.price),
                stock_qty: Number(product.stock_qty)
            }))
            .filter(product => {
                return (
                    Number.isInteger(product.id) &&
                    product.name.length > 0 &&
                    Number.isFinite(product.price) &&
                    product.price >= 0 &&
                    Number.isFinite(product.stock_qty) &&
                    product.stock_qty > 0
                );
            });

        if (availableProducts.length === 0) {
            return res.status(400).json({
                error: "There are no available products."
            });
        }

        const prompt = `
You are the Meal AI for a grocery-store website named TechMart.

Create a grocery shopping plan for the requested meal.

REQUESTED MEAL:
${meal.trim()}

NUMBER OF PEOPLE:
${servingCount}

MAXIMUM BUDGET:
$${maximumBudget.toFixed(2)}

DIETARY PREFERENCE:
${dietaryPreference}

AVAILABLE STORE PRODUCTS:
${JSON.stringify(availableProducts, null, 2)}

IMPORTANT RULES:

1. Use only products listed in AVAILABLE STORE PRODUCTS.
2. Never invent a product or product ID.
3. Respect the dietary preference.
4. Try to keep the total cost within the maximum budget.
5. Select only ingredients that are useful for the requested meal.
6. Use realistic quantities for the number of people.
7. Each quantity must be a whole number between 1 and 10.
8. Do not choose more than the available stock quantity.
9. Do not include products with zero stock.
10. Give a brief reason for each ingredient.
`.trim();

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt,

            config: {
                responseMimeType: "application/json",

                responseSchema: {
                    type: "object",

                    properties: {
                        title: {
                            type: "string",
                            description: "The name of the planned meal."
                        },

                        description: {
                            type: "string",
                            description:
                                "A brief description of the meal and shopping plan."
                        },

                        items: {
                            type: "array",

                            items: {
                                type: "object",

                                properties: {
                                    productId: {
                                        type: "integer",
                                        description:
                                            "The exact ID of a product in the supplied catalog."
                                    },

                                    quantity: {
                                        type: "integer",
                                        description:
                                            "The quantity to buy, from 1 through 10."
                                    },

                                    reason: {
                                        type: "string",
                                        description:
                                            "A short explanation of why the product is needed."
                                    }
                                },

                                required: [
                                    "productId",
                                    "quantity",
                                    "reason"
                                ]
                            }
                        }
                    },

                    required: [
                        "title",
                        "description",
                        "items"
                    ]
                }
            }
        });

        if (!response.text) {
            throw new Error("Gemini returned an empty response.");
        }

        let mealPlan;

        try {
            mealPlan = JSON.parse(response.text);
        } catch {
            console.error(
                "Gemini returned invalid JSON:",
                response.text
            );

            return res.status(502).json({
                error:
                    "Gemini returned an invalid meal plan. Please try again."
            });
        }

        // Create a map so we can verify every product Gemini selected.
        const productMap = new Map(
            availableProducts.map(product => [
                product.id,
                product
            ])
        );

        const validItems = Array.isArray(mealPlan.items)
            ? mealPlan.items
                .map(item => {
                    const productId = Number(item.productId);
                    const product = productMap.get(productId);

                    // Reject products not present in the catalog.
                    if (!product) {
                        return null;
                    }

                    const requestedQuantity =
                        Math.round(Number(item.quantity)) || 1;

                    // Keep quantity within the allowed range and stock amount.
                    const quantity = Math.max(
                        1,
                        Math.min(
                            requestedQuantity,
                            product.stock_qty,
                            10
                        )
                    );

                    return {
                        productId,
                        quantity,
                        reason: String(
                            item.reason ||
                            "Recommended ingredient for this meal."
                        ).slice(0, 180)
                    };
                })
                .filter(Boolean)
                .slice(0, 12)
            : [];

        if (validItems.length === 0) {
            return res.status(422).json({
                error:
                    "No matching ingredients were found in the store catalog."
            });
        }

        res.json({
            title: String(
                mealPlan.title || meal.trim()
            ).slice(0, 100),

            description: String(
                mealPlan.description ||
                "A meal plan created using available TechMart products."
            ).slice(0, 300),

            items: validItems
        });
    } catch (error) {
        console.error("Gemini Meal AI error:", error);

        const errorMessage = String(
            error?.message || error
        ).toLowerCase();

        let userMessage =
            "Meal AI failed. Check the VS Code terminal for details.";

        if (
            errorMessage.includes("api key") ||
            errorMessage.includes("unauthenticated") ||
            errorMessage.includes("401")
        ) {
            userMessage =
                "Your Gemini API key is missing or invalid.";
        } else if (
            errorMessage.includes("quota") ||
            errorMessage.includes("rate limit") ||
            errorMessage.includes("429")
        ) {
            userMessage =
                "The Gemini request limit was reached. Try again later.";
        } else if (
            errorMessage.includes("model") &&
            errorMessage.includes("not found")
        ) {
            userMessage =
                "The Gemini model is unavailable. Check the model name.";
        }

        res.status(500).json({
            error: userMessage
        });
    }
});

// Optional test route.
app.get("/api/status", (req, res) => {
    res.json({
        working: true,
        message: "The TechMart server is running."
    });
});

app.listen(port, () => {
    console.log("");
    console.log("TechMart server started successfully.");
    console.log(`Open: http://localhost:${port}/planner.html`);
    console.log("");
});