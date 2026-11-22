from django.urls import path
from .views import (
    SchemeListView,
    SubSchemeListView,
    WorkerSchemeRecordListView,
    DashboardSummaryView,
    SchemeDistributionView,
    SubSchemeDistributionView,
    DistrictDistributionView,
    BenefitStatusDistributionView,
    RegistrationYearDistributionView,
    ApplicationTrendsView,
)


urlpatterns = [
    path("schemes/", SchemeListView.as_view(), name="scheme-list"),
    path("subschemes/", SubSchemeListView.as_view(), name="subscheme-list"),
    path(
        "worker-records/",
        WorkerSchemeRecordListView.as_view(),
        name="worker-record-list",
    ),
    path(
        "dashboard-summary/",
        DashboardSummaryView.as_view(),
        name="dashboard-summary",
    ),
    path(
    "scheme-distribution/",
    SchemeDistributionView.as_view(),
    name="scheme-distribution",
),
path(
    "subscheme-distribution/",
    SubSchemeDistributionView.as_view(),
    name="subscheme-distribution",
),
path(
    "district-distribution/",
    DistrictDistributionView.as_view(),
    name="district-distribution",
),
path(
    "benefit-status-distribution/",
    BenefitStatusDistributionView.as_view(),
    name="benefit-status-distribution",
),
path(
    "registration-year-distribution/",
    RegistrationYearDistributionView.as_view(),
    name="registration-year-distribution",
),
path(
    "application-trends/",
    ApplicationTrendsView.as_view(),
    name="application-trends",
),
]