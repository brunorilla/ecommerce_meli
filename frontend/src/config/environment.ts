const getEnvVar = (key: string, defaultValue?: string): string => {
    const value = import.meta.env[key] || defaultValue;

    if (!value) {
        throw new Error(`Missing required environment variable: ${key}`);
    }

    return value;
};

export const config = {
    API_URL: getEnvVar("VITE_API_URL", "http://localhost:5000"),
    ENV: getEnvVar("VITE_ENV", "development"),
} as const;

// Validate on load
if (!config.API_URL) {
    console.error("Configuration Error: API_URL is required");
}
