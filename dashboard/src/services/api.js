const API_URL = "http://localhost:8080";

export async function getResults() {
    const response = await fetch(`${API_URL}/results`);

    if (!response.ok) {
        throw new Error("Failed to fetch results");
    }

    return response.json();
}