import axios from 'axios';
/**
 * Reusable Logging Middleware for Affordmed Test Server
 * @param stack - Stack type ("backend" or "frontend")
 * @param level - Log severity level
 * @param pkg - The package/module the log originated from
 * @param message - The log message describing the event
 */
export async function Log(stack, level, pkg, message) {
    // Note: Provide your authorization token via the AFFORDMED_AUTH_TOKEN environment variable
    const token = process.env.AFFORDMED_AUTH_TOKEN;
    if (!token) {
        console.warn("[Log Middleware] No AFFORDMED_AUTH_TOKEN found in environment variables. Log was not sent to test server.");
        console.log(`[${stack}] [${level}] [${pkg}] ${message}`);
        return;
    }
    try {
        const response = await axios.post("https://20.207.122.201/evaluation-service/logs", {
            stack,
            level,
            package: pkg,
            message
        }, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    }
    catch (error) {
        console.error("[Log Middleware] Failed to send log to the test server:", error);
    }
}
