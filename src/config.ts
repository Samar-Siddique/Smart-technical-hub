const env = import.meta.env;

// 1. Defined strong types for your config
interface Config {
    apiBaseUrl: string;
    stripe: {
        publicKey: string;
    };
}

// 2. Validate required environment variables immediately
const stripePublicKey = env.VITE_STRIPE_PUBLIC_KEY;

if (!stripePublicKey) {
    console.error(
        "❌ Missing VITE_STRIPE_PUBLIC_KEY in environment variables. Payment features will not work."
    );
}

// 3. Export a centralized, typed config object
const config: Config = {
    apiBaseUrl: env.VITE_API_BASE_URL || "http://localhost:4000/api/v1",
    stripe: {
        publicKey: stripePublicKey || "", // specific fallback or empty string handled by UI
    },
};

export default config;
