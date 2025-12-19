
from analytics_agent import run_ga4_query

def handle_query(req):
    if req.propertyId:
        return run_ga4_query(req.query, req.propertyId)
    return {"message": "SEO agent not implemented in Tier-1 mode"}
