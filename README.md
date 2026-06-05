# Saucedemo & Reqres Cypress Test Automation Framework

Containerized E2E UI and API testing framework built with **Cypress**, **JavaScript**, **Docker Compose**.

---

## Setup & Execution

### Prerequisites
* **Node.js** (v18+ or v20+)
* **Docker** & **Docker Compose**

### Configuration
1. Copy the environment configuration file template: `cp .env.example .env`
2. Open the created `.env` file and ensure the credentials and API keys match your environment setup.

---

## Running via Docker (Headless)

Run the following command in your terminal to build the containers and execute the test suite:

docker-compose up --build

To stop the containers and clean up resources, run:

docker-compose down

---

## Running Locally (Headed / Debug)

### Installation

Run the following command to install all project dependencies:

npm install

### Available Scripts
* **Run all automated tests (Headless):** `npm run cy:run`
* **Open Cypress Test Runner (Headed / Interactive):** `npm run cy:open`
* **Execute only UI & Network tests:** `npm run cy:run:ui`
* **Execute only Backend API schema validation tests:** `npm run cy:run:api`
* **Automatically fix code formatting and style issues:** `npm run format`


## Engineering Reflection

1. Framework Scaling (300+ Tests)
To scale our testing effectively, we build a clean, extensible architecture with complete test case isolation, which guarantees stable parallel execution without conflicts. We optimize execution speed by strategically using "shortcuts": we mock the entire backend unless it is a full E2E test, and populate the database with the required entities directly if mocking is not possible, bypassing slow UI steps.

2. Flakiness Mitigation & Monitoring
To eliminate flakiness, we rely on deep analytics and detailed reporting. We use controlled retries to neutralize environment networking issues, isolate tests from the backend via mocks in scenarios where full E2E testing isn't required, and implement smart dynamic waits instead of hardcoded delays, maintaining high quality of our checks.

3. PR Strategy vs. Nightly Runs
Our PR pipeline acts as a fast and strict quality gate. It includes only unit tests, API tests, and a smoke suite for instant feedback. Heavy, full regression testing is completely shifted to automated nightly runs so it doesn't block code delivery during the day.