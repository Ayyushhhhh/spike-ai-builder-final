# **App Name**: InsightFlow

## Core Features:

- API Endpoint: Expose a single HTTP POST endpoint /query that accepts a JSON payload with 'query' and 'propertyId' fields.
- GA4 Analytics Agent: Fetch data from Google Analytics Data API based on the provided propertyId and query. Handles missing credentials gracefully.
- SEO Agent: Retrieve SEO data from Google Sheets, enabling filtering, grouping, and aggregation. Adapt to schema changes dynamically.
- Intent Detection: Employ Gemini to detect the intent behind the natural language query and route it to the appropriate agent(s).
- Task Decomposition & Fusion: Use Gemini to decompose complex queries into sub-tasks and merge the responses from multiple agents for a unified answer. Use it as a 'tool' for the decomposition and fusion
- Natural Language Explanation: Generate human-readable explanations of the insights derived from the analytics data using Gemini.
- Graceful Error Handling: Provide informative error messages in natural language when issues arise during data fetching or processing.

## Style Guidelines:

- Primary color: Deep Indigo (#4B0082) to convey intelligence and authority.
- Background color: Light Gray (#F0F0F0), offering a neutral and clean backdrop.
- Accent color: Violet (#8F00FF), providing a modern and attention-grabbing element.
- Body and headline font: 'Inter', a grotesque-style sans-serif providing a modern, machined, objective, neutral look; suitable for headlines or body text.
- Simple and professional icons to represent data sources and insights.
- Clean and well-structured layout for presenting insights and explanations.
- Subtle animations to enhance user experience and draw attention to key data points.