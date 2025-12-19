
from google.analytics.data_v1beta import BetaAnalyticsDataClient
from google.analytics.data_v1beta.types import RunReportRequest
from google.oauth2 import service_account

def run_ga4_query(query, property_id):
    credentials = service_account.Credentials.from_service_account_file(
        "credentials.json"
    )
    client = BetaAnalyticsDataClient(credentials=credentials)

    request = RunReportRequest(
        property=f"properties/{property_id}",
        dimensions=[],
        metrics=[],
        date_ranges=[{"start_date": "7daysAgo", "end_date": "today"}],
    )

    response = client.run_report(request)
    return {
        "note": "Live GA4 call executed",
        "rows": len(response.rows),
        "message": "GA4 data fetched successfully"
    }
