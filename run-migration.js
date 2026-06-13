"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const typeorm_config_1 = __importDefault(require("./src/typeorm.config"));
async function runMigrations() {
    try {
        console.log('Initializing database connection...');
        await typeorm_config_1.default.initialize();
        console.log('Database connection initialized');
        console.log('Running migrations...');
        await typeorm_config_1.default.runMigrations();
        console.log('Migrations executed successfully!');
        await typeorm_config_1.default.destroy();
    }
    catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
}
runMigrations();
//# sourceMappingURL=run-migration.js.map