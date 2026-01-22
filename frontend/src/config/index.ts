interface AppConfig {
  apiUrl: string;
  defaultLanguage: string;
  supportedLanguages: readonly string[];
}

const getEnvVar = (key: string, defaultValue: string): string => {
  return import.meta.env[key] || defaultValue;
};

export const config: AppConfig = {
  apiUrl: getEnvVar("VITE_API_URL", "http://localhost:5000"),
  defaultLanguage: "es",
  supportedLanguages: ["es", "en", "pt"] as const,
} as const;
