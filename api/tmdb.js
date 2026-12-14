
export default async function handler(req, res) {

    if (req.method !== "GET") {
        return res.status(405).json({
            error: "Method Not Allowed"
        });
    }

    const endpoint = req.query.endpoint;

    const allowedPaths = [
        /^\/3\/genre\/movie\/list$/,
        /^\/3\/discover\/movie$/,
        /^\/3\/movie\/now_playing$/,
        /^\/3\/movie\/\d+$/,
        /^\/3\/search\/movie$/,
        /^\/3\/collection\/\d+$/
    ];

    if (
        typeof endpoint !== "string" ||
        !endpoint.startsWith("/3/") ||
        endpoint.startsWith("//")
    ) {
        return res.status(400).json({
            error: "Invalid endpoint"
        });
    }

    const pathname = endpoint.split("?")[0];

    if (!allowedPaths.some(pattern => pattern.test(pathname))) {
        return res.status(400).json({
            error: "API endpoint not allowed"
        });
    }

    const token = process.env.TMDB_ACCESS_TOKEN;

    if (!token) {
        return res.status(500).json({
            error: "TMDB access token is missing"
        });
    }

    try {
        const url = new URL(
            endpoint,
            "https://api.themoviedb.org"
        );

        const response = await fetch(url, {
            method: "GET",
            headers: {
                accept: "application/json",
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();

        return res.status(response.status).json(data);

    } catch (error) {
        console.error("TMDB API Error:", error);

        return res.status(500).json({
            error: "TMDB API request failed"
        });
    }
}
