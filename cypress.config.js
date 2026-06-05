const { defineConfig } = require("cypress");
const fs = require("fs");
const path = require("path");
require('dotenv').config();

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    viewportWidth: 1280,
    viewportHeight: 720,
    screenshotOnRunFailure: true,
    video: false,
    env: {
      reqresApiUrl: 'https://reqres.in/api'
    },
    setupNodeEvents(on, config) {
      const envFilePath = path.resolve(config.projectRoot, '.env');
      
      if (!fs.existsSync(envFilePath)) {
        throw new Error(
          `\nENVIRONMENT ERROR: The '.env' configuration file is missing!\n` +
          `Please copy '.env.example' to '.env' and populate your secrets.\n`
        );
      }

      // Automatically injection of process.env (from .env or OS) into Cypress.env
      Object.keys(process.env).forEach((key) => {
        if (key.startsWith('CYPRESS_')) {
          const cypressKey = key.replace('CYPRESS_', '');
          config.env[cypressKey] = process.env[key];
        }
      });

      return config;
    },
  },
});