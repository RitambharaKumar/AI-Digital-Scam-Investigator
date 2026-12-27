
const API_URL = "http://127.0.0.1:8000";

export async function analyzeMessage(message) {
    const response = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
    });

    if (!response.ok) {
        throw new Error("Message analysis failed");
    }

    return response.json();
}

export async function analyzeURL(url) {
    const response = await fetch(`${API_URL}/analyze-url`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
    });

    if (!response.ok) {
        throw new Error("URL analysis failed");
    }

    return response.json();
}

export async function getHistory() {
    const response = await fetch(`${API_URL}/history`);

    if (!response.ok) {
        throw new Error("Could not load investigation history");
    }

    return response.json();
}

export async function getInvestigation(id) {
    const response = await fetch(`${API_URL}/history/${id}`);

    if (!response.ok) {
        throw new Error("Investigation not found");
    }

    return response.json();
}
