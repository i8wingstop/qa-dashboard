
// IMPORTANT: This service now uses the OpenAI API.
// Your API_KEY environment variable should be set to your OpenAI API Key.
const API_KEY = process.env.API_KEY || "YOUR_OPENAI_API_KEY_HERE";

if (!API_KEY || API_KEY === "YOUR_OPENAI_API_KEY_HERE") {
  console.warn("OpenAI API key is not set. Please provide your API key. The app will use mock data.");
}

/**
 * Analyzes a developer's status update with OpenAI to determine if the task is completed.
 * @param developerResponse - The text response from a developer.
 * @returns A promise that resolves to true if the task is complete, false otherwise.
 */
export const analyzeStatusWithAI = async (developerResponse: string): Promise<boolean> => {
  if (!API_KEY || API_KEY === "YOUR_OPENAI_API_KEY_HERE") {
    console.log("No OpenAI API key found. Returning a mock analysis result.");
    return Math.random() > 0.5;
  }

  try {
    const prompt = `Analyze the following developer update and determine if the task is complete. Respond with only "true" if it is complete, and "false" otherwise. Do not add any other text or explanation. Update: "${developerResponse}"`;
    
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        temperature: 0,
        max_tokens: 5,
      })
    });

    if (!response.ok) {
        const errorData = await response.json();
        console.error("OpenAI API Error Response:", errorData);
        throw new Error(`OpenAI API error: ${response.statusText}`);
    }

    const data = await response.json();
    const text = data.choices[0]?.message?.content?.trim().toLowerCase();
    
    if (text === 'true') {
      return true;
    }
    if (text === 'false') {
      return false;
    }
    
    console.warn(`OpenAI returned an unexpected response: "${text}". Defaulting to false.`);
    return false;

  } catch (error) {
    console.error("Error analyzing status with OpenAI API:", error);
    throw new Error('OpenAI API request failed.');
  }
};
