
# Spike AI Builder – Final Submission

## Overview
This repository contains a Spike-compliant AI backend implementing a Tier-1 GA4 Analytics Agent.

## How to Run
```bash
bash deploy.sh
```

## API
POST http://localhost:8080/query

Body:
{
  "propertyId": "<GA4_PROPERTY_ID>",
  "query": "analytics question"
}

## Compliance
- credentials.json at root
- deploy.sh auto-starts server
- Port 8080
