function getEnv(key, defaultValue) {
    const value = process.env[key] || defaultValue;
    if (!value) {
        throw new Error(`Enviorment Variable ${key} is missing`);
    }
    return value;
}

const config = {
    PORT: getEnv("PORT", 3000),
    DEV_MONGODB_URI: getEnv("DEV_MONGODB_URI"),
    PROD_MONGODB_URI: getEnv("PROD_MONGODB_URI"),
};

export default config;
