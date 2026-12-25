console.log("JavaScript loaded successfully!");

function generatePrompt() {
    const task = document.getElementById("task").value.trim();
    const role = document.getElementById("role").value.trim();
    const context = document.getElementById("context").value.trim();
    const constraint = document.getElementById("constraint").value.trim();
    const format = document.getElementById("format").value.trim();
    const example = document.getElementById("example").value.trim();

    if (!task || !role || !context || !constraint || !format) {
        alert("Please fill in all required fields!");
        return;
    }

    const prompt = `
You are an expert prompt engineer.

ROLE:
${role}

TASK:
${task}

CONTEXT:
${context}

CONSTRAINTS:
${constraint}

OUTPUT FORMAT:
${format}

EXAMPLE:
${example || "No example provided."}

Please follow all the instructions above and provide a clear, accurate, and helpful response.
`;

    const output = document.getElementById("enhancedPrompt");

    if (!output) {
        alert("Error: enhancedPrompt textarea not found in HTML.");
        return;
    }

    output.value = prompt.trim();

    document.getElementById("answer").value = "";

    alert("Enhanced Prompt Generated Successfully!");
}


async function generateAnswer() {
    const prompt = document.getElementById("enhancedPrompt").value.trim();
    const answerBox = document.getElementById("answer");

    if (!prompt) {
        alert("Please generate the enhanced prompt first!");
        return;
    }

    answerBox.value = "Generating AI answer... Please wait.";

    try {
        console.log("Sending prompt to Gemini...");

        const response = await fetch("/api/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ prompt: prompt })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Gemini API request failed");
        }

        answerBox.value = data.answer || "No answer received from Gemini.";

        console.log("AI answer generated successfully!");

    } catch (error) {
        console.error("Error:", error);
        answerBox.value = "Error: " + error.message;
    }
}
