{
  "testEnvironment": "node",
  "collectCoverageFrom": [
    "src/**/*.js",
    "!src/server.js",
    "!src/app.js",
    "!src/config/**",
    "!src/database/**"
  ],
  "coveragePathIgnorePatterns": [
    "/node_modules/",
    "/tests/"
  ],
  "testMatch": [
    "**/tests/**/*.test.js"
  ],
  "setupFilesAfterEnv": ["<rootDir>/tests/setup.js"],
  "verbose": true,
  "bail": false,
  "testTimeout": 10000
}
