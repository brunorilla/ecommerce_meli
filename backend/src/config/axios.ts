import axios from "axios";
import { logger } from "../utils/logger";

// Configure axios defaults
axios.defaults.timeout = 10000; // 10 seconds
axios.defaults.headers.common["Content-Type"] = "application/json";

// Request interceptor
axios.interceptors.request.use(
    (config) => {
        logger.debug(`Axios Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
    },
    (error) => {
        logger.error(`Axios Request Error: ${error.message}`);
        return Promise.reject(error);
    }
);

// Response interceptor
axios.interceptors.response.use(
    (response) => {
        logger.debug(`Axios Response: ${response.status} ${response.config.url}`);
        return response;
    },
    (error) => {
        if (error.response) {
            logger.error(
                `Axios Response Error: ${error.response.status} ${error.config?.url} - ${error.response.statusText}`
            );
        } else if (error.request) {
            logger.error(`Axios Request Error: No response received - ${error.config?.url}`);
        } else {
            logger.error(`Axios Error: ${error.message}`);
        }
        return Promise.reject(error);
    }
);

export default axios;
