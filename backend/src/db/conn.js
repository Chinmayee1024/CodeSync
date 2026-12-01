
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const environment = (
            process.env.NODE_ENV || 'development'
        ).toLowerCase();

        const DB =
            environment === 'production'
                ? process.env.PROD_DB
                : process.env.LOCAL_DB;

        if (!DB) {
            throw new Error(
                `Database URL missing for ${environment} environment`
            );
        }

        await mongoose.connect(DB);

        console.log(`MongoDB Connected Successfully!`);
        console.log(`Environment: ${environment}`);

    } catch (error) {
        console.error('Database Connection Failed:', error.message);
        throw error;
    }
};

module.exports = connectDB;
