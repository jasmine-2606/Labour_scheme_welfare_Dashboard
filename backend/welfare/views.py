from django.db.models import Count, Sum, Avg, Min, Max
from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAdminUser

from .models import Scheme, SubScheme, WorkerSchemeRecord
from .serializers import (
    SchemeSerializer,
    SubSchemeSerializer,
    WorkerSchemeRecordSerializer,
)



class SchemeListView(generics.ListAPIView):
    queryset = Scheme.objects.all().order_by("scheme_code")
    serializer_class = SchemeSerializer


class SubSchemeListView(generics.ListAPIView):
    queryset = SubScheme.objects.all().order_by(
        "scheme_code", "subscheme_code"
    )
    serializer_class = SubSchemeSerializer


class WorkerSchemeRecordListView(generics.ListAPIView):
    queryset = WorkerSchemeRecord.objects.all().order_by("id")
    serializer_class = WorkerSchemeRecordSerializer
    permission_classes = [IsAdminUser]

    filterset_fields = [
        "scheme_code",
        "subscheme_code",
        "distcode",
        "benefit_status",
        "reg_year",
    ]

class DashboardSummaryView(APIView):

    def get(self, request):
        total_applications = WorkerSchemeRecord.objects.count()

        total_schemes = Scheme.objects.count()

        total_subschemes = SubScheme.objects.count()

        approved_applications = WorkerSchemeRecord.objects.filter(
            approved_date__isnull=False
        ).count()

        pending_applications = WorkerSchemeRecord.objects.filter(
            approved_date__isnull=True
        ).count()

        approval_rate = (
            round((approved_applications / total_applications) * 100, 2)
            if total_applications > 0 else 0
        )

        data = {
            "total_applications": total_applications,
            "total_schemes": total_schemes,
            "total_subschemes": total_subschemes,
            "approved_applications": approved_applications,
            "pending_applications": pending_applications,
            "approval_rate": approval_rate,
        }

        return Response(data)

class SchemeDistributionView(APIView):

    def get(self, request):
        scheme_distribution = (
            WorkerSchemeRecord.objects
            .values("scheme_code")
            .annotate(total_applications=Count("id"))
            .order_by("scheme_code")
        )

        data = {
            "scheme_distribution": list(scheme_distribution)
        }

        return Response(data)

class SubSchemeDistributionView(APIView):

    def get(self, request):
        subscheme_distribution = (
            WorkerSchemeRecord.objects
            .values("scheme_code", "subscheme_code")
            .annotate(total_applications=Count("id"))
            .order_by("scheme_code", "subscheme_code")
        )

        data = {
            "subscheme_distribution": list(subscheme_distribution)
        }

        return Response(data)

class DistrictDistributionView(APIView):

    def get(self, request):
        district_distribution = (
            WorkerSchemeRecord.objects
            .values("distcode")
            .annotate(total_applications=Count("id"))
            .order_by("distcode")
        )

        data = {
            "district_distribution": list(district_distribution)
        }

        return Response(data)

class DistrictRankingView(APIView):

    def get(self, request):
        district_ranking = (
            WorkerSchemeRecord.objects
            .values("distcode")
            .annotate(
                total_applications=Count("id")
            )
            .filter(total_applications__gte=20)
            .order_by("-total_applications")
        )

        data = {
            "district_ranking": list(district_ranking)
        }

        return Response(data)

class DistrictSchemeDistributionView(APIView):

    def get(self, request):
        district_scheme_distribution = (
            WorkerSchemeRecord.objects
            .values("distcode", "scheme_code")
            .annotate(
                total_applications=Count("id")
            )
            .filter(total_applications__gte=20)
            .order_by("distcode", "scheme_code")
        )

        data = {
            "district_scheme_distribution": list(
                district_scheme_distribution
            )
        }

        return Response(data)

class DistrictBenefitStatusView(APIView):

    def get(self, request):
        district_benefit_status = (
            WorkerSchemeRecord.objects
            .values("distcode", "benefit_status")
            .annotate(
                total_applications=Count("id")
            )
            .filter(total_applications__gte=20)
            .order_by("distcode", "benefit_status")
        )

        data = {
            "district_benefit_status": list(
                district_benefit_status
            )
        }

        return Response(data)

class DistrictAmountDistributionView(APIView):

    def get(self, request):
        district_amount_distribution = (
            WorkerSchemeRecord.objects
            .values("distcode")
            .annotate(
                records_with_amount=Count("amount"),
                total_recorded_amount=Sum("amount"),
                average_recorded_amount=Avg("amount"),
            )
            .filter(records_with_amount__gte=20)
            .order_by("-total_recorded_amount")
        )

        data = {
            "district_amount_distribution": list(
                district_amount_distribution
            )
        }

        return Response(data)

class DistrictInsightsView(APIView):

    def get(self, request):

        # District ranking
        district_ranking = list(
            WorkerSchemeRecord.objects
            .values("distcode")
            .annotate(
                total_applications=Count("id")
            )
            .filter(total_applications__gte=20)
            .order_by("-total_applications")
        )

        # District recorded amounts
        district_amounts = list(
            WorkerSchemeRecord.objects
            .values("distcode")
            .annotate(
                records_with_amount=Count("amount"),
                total_recorded_amount=Sum("amount"),
            )
            .filter(records_with_amount__gte=20)
            .order_by("-total_recorded_amount")
        )

        insights = {
            "districts_included": len(district_ranking),
            "highest_application_district": (
                district_ranking[0]
                if district_ranking else None
            ),
            "lowest_application_district": (
                district_ranking[-1]
                if district_ranking else None
            ),
            "highest_recorded_amount_district": (
                district_amounts[0]
                if district_amounts else None
            ),
        }

        return Response({
            "district_insights": insights
        })

class BenefitStatusDistributionView(APIView):

    def get(self, request):
        status_distribution = (
            WorkerSchemeRecord.objects
            .values("benefit_status")
            .annotate(total_applications=Count("id"))
            .order_by("benefit_status")
        )

        data = {
            "status_distribution": list(status_distribution)
        }

        return Response(data)

class RegistrationYearDistributionView(APIView):

    def get(self, request):
        year_distribution = (
            WorkerSchemeRecord.objects
            .values("reg_year")
            .annotate(total_applications=Count("id"))
            .order_by("reg_year")
        )

        data = {
            "year_distribution": list(year_distribution)
        }

        return Response(data)

class ApplicationTrendsView(APIView):

    def get(self, request):
        application_trends = (
            WorkerSchemeRecord.objects
            .filter(applied_date__isnull=False)
            .values("applied_date__year", "applied_date__month")
            .annotate(total_applications=Count("id"))
            .order_by(
                "applied_date__year",
                "applied_date__month"
            )
        )

        data = {
            "application_trends": list(application_trends)
        }

        return Response(data)

class DateAnalyticsView(APIView):

    def get(self, request):
        total_records = WorkerSchemeRecord.objects.count()

        date_analytics = {
            "total_records": total_records,
            "application_dates": WorkerSchemeRecord.objects.filter(
                applied_date__isnull=False
            ).count(),
            "verification_dates": WorkerSchemeRecord.objects.filter(
                verified_date__isnull=False
            ).count(),
            "approval_dates": WorkerSchemeRecord.objects.filter(
                approved_date__isnull=False
            ).count(),
            "payment_dates": WorkerSchemeRecord.objects.filter(
                payment_date__isnull=False
            ).count(),
            "date_payment_records": WorkerSchemeRecord.objects.filter(
                date_payment__isnull=False
            ).count(),
        }

        return Response(date_analytics)

class ApprovalTrendsView(APIView):

    def get(self, request):
        approval_trends = (
            WorkerSchemeRecord.objects
            .filter(approved_date__isnull=False)
            .values(
                "approved_date__year",
                "approved_date__month"
            )
            .annotate(total_approvals=Count("id"))
            .order_by(
                "approved_date__year",
                "approved_date__month"
            )
        )

        data = {
            "approval_trends": list(approval_trends)
        }

        return Response(data)

class VerificationTrendsView(APIView):

    def get(self, request):
        verification_trends = (
            WorkerSchemeRecord.objects
            .filter(verified_date__isnull=False)
            .values(
                "verified_date__year",
                "verified_date__month"
            )
            .annotate(total_verifications=Count("id"))
            .order_by(
                "verified_date__year",
                "verified_date__month"
            )
        )

        data = {
            "verification_trends": list(verification_trends)
        }

        return Response(data)

class PaymentTrendsView(APIView):

    def get(self, request):

        payment_date_trends = (
            WorkerSchemeRecord.objects
            .filter(payment_date__isnull=False)
            .values(
                "payment_date__year",
                "payment_date__month"
            )
            .annotate(total_records=Count("id"))
            .order_by(
                "payment_date__year",
                "payment_date__month"
            )
        )

        date_payment_trends = (
            WorkerSchemeRecord.objects
            .filter(date_payment__isnull=False)
            .values(
                "date_payment__year",
                "date_payment__month"
            )
            .annotate(total_records=Count("id"))
            .order_by(
                "date_payment__year",
                "date_payment__month"
            )
        )

        data = {
            "payment_date_trends": list(payment_date_trends),
            "date_payment_trends": list(date_payment_trends),
        }

        return Response(data)

class AmountSummaryView(APIView):

    def get(self, request):
        amount_summary = WorkerSchemeRecord.objects.aggregate(
            records_with_amount=Count("amount"),
            total_recorded_amount=Sum("amount"),
            average_recorded_amount=Avg("amount"),
            minimum_recorded_amount=Min("amount"),
            maximum_recorded_amount=Max("amount"),
        )

        data = {
            "amount_summary": amount_summary
        }

        return Response(data)

class SchemeAmountDistributionView(APIView):

    def get(self, request):
        scheme_amount_distribution = (
            WorkerSchemeRecord.objects
            .values("scheme_code")
            .annotate(
                records_with_amount=Count("amount"),
                total_recorded_amount=Sum("amount"),
            )
            .filter(records_with_amount__gte=20)
            .order_by("-total_recorded_amount")
        )

        data = {
            "scheme_amount_distribution": list(
                scheme_amount_distribution
            )
        }

        return Response(data)

class FilteredApplicationAnalyticsView(APIView):

    def get(self, request):
        queryset = WorkerSchemeRecord.objects.all()

        scheme_code = request.query_params.get("scheme_code")
        subscheme_code = request.query_params.get("subscheme_code")
        distcode = request.query_params.get("distcode")
        reg_year = request.query_params.get("reg_year")
        benefit_status = request.query_params.get("benefit_status")

        if scheme_code:
            queryset = queryset.filter(scheme_code=scheme_code)

        if subscheme_code:
            queryset = queryset.filter(subscheme_code=subscheme_code)

        if distcode:
            queryset = queryset.filter(distcode=distcode)

        if reg_year:
            queryset = queryset.filter(reg_year=reg_year)

        if benefit_status:
            queryset = queryset.filter(benefit_status=benefit_status)

        total_applications = queryset.count()

        scheme_distribution = list(
            queryset.values("scheme_code")
            .annotate(total_applications=Count("id"))
            .filter(total_applications__gte=20)
            .order_by("scheme_code")
        )

        district_distribution = list(
            queryset.values("distcode")
            .annotate(total_applications=Count("id"))
            .filter(total_applications__gte=20)
            .order_by("distcode")
        )

        registration_year_distribution = list(
            queryset.values("reg_year")
            .annotate(total_applications=Count("id"))
            .filter(total_applications__gte=20)
            .order_by("reg_year")
        )

        benefit_status_distribution = list(
            queryset.values("benefit_status")
            .annotate(total_applications=Count("id"))
            .filter(total_applications__gte=20)
            .order_by("benefit_status")
        )

        data = {
            "total_applications": total_applications,
            "scheme_distribution": scheme_distribution,
            "district_distribution": district_distribution,
            "registration_year_distribution": registration_year_distribution,
            "benefit_status_distribution": benefit_status_distribution,
        }

        return Response(data)

# ==========================================
# PHASE 18: BENEFIT STATUS ANALYSIS
# ==========================================

class BenefitStatusAnalysisView(APIView):

    def get(self, request):
        queryset = WorkerSchemeRecord.objects.all()

        scheme_code = request.query_params.get("scheme_code")
        reg_year = request.query_params.get("reg_year")
        benefit_status = request.query_params.get("benefit_status")

        if scheme_code:
            queryset = queryset.filter(scheme_code=scheme_code)

        if reg_year:
            queryset = queryset.filter(reg_year=reg_year)

        if benefit_status:
            queryset = queryset.filter(benefit_status=benefit_status)

        total_applications = queryset.count()

        status_distribution = list(
            queryset.values("benefit_status")
            .annotate(total_applications=Count("id"))
            .filter(total_applications__gte=20)
            .order_by("benefit_status")
        )

        scheme_status_distribution = list(
            queryset.values("scheme_code", "benefit_status")
            .annotate(total_applications=Count("id"))
            .filter(total_applications__gte=20)
            .order_by("scheme_code", "benefit_status")
        )

        year_status_distribution = list(
            queryset.values("reg_year", "benefit_status")
            .annotate(total_applications=Count("id"))
            .filter(total_applications__gte=20)
            .order_by("reg_year", "benefit_status")
        )

        highest_status = max(
            status_distribution,
            key=lambda item: item["total_applications"],
            default=None,
        )

        data = {
            "total_applications": total_applications,
            "status_categories": len(status_distribution),
            "highest_volume_status": highest_status,
            "status_distribution": status_distribution,
            "scheme_status_distribution": scheme_status_distribution,
            "year_status_distribution": year_status_distribution,
        }

        return Response(data)
    
# ==========================================
# PHASE 19: APPLICATION PROCESSING TIME ANALYSIS
# ==========================================

class ProcessingTimeAnalyticsView(APIView):

    def get(self, request):
        from statistics import median

        total_records = WorkerSchemeRecord.objects.count()

        records = WorkerSchemeRecord.objects.filter(
            applied_date__isnull=False,
            approved_date__isnull=False
        ).values_list(
            "applied_date",
            "approved_date",
            "reg_year"
        )

        records_with_both_dates = len(records)

        durations = []
        year_durations = {}

        invalid_chronology_records = 0

        for applied_date, approved_date, reg_year in records:

            # Convert datetime to date when necessary
            if hasattr(approved_date, "date"):
                approved_date = approved_date.date()

            duration = (approved_date - applied_date).days

            # Exclude invalid date sequences
            if duration < 0:
                invalid_chronology_records += 1
                continue

            durations.append(duration)

            if reg_year is not None:
                year_durations.setdefault(reg_year, []).append(duration)

        valid_records = len(durations)

        # Missing application or approval dates
        missing_date_records = (
            total_records - records_with_both_dates
        )

        # Processing duration categories
        duration_ranges = [
            ("0-7 days", 0, 7),
            ("8-30 days", 8, 30),
            ("31-90 days", 31, 90),
            ("91-180 days", 91, 180),
            ("181-365 days", 181, 365),
            ("Above 365 days", 366, None),
        ]

        duration_distribution = []

        for label, lower, upper in duration_ranges:

            if upper is None:
                count = sum(
                    duration >= lower
                    for duration in durations
                )
            else:
                count = sum(
                    lower <= duration <= upper
                    for duration in durations
                )

            duration_distribution.append({
                "duration_range": label,
                "total_records": count,
            })

        # Registration-year-wise processing analysis
        year_wise_processing = []

        for year, year_values in sorted(year_durations.items()):

            if len(year_values) < 20:
                continue

            year_wise_processing.append({
                "reg_year": year,
                "total_records": len(year_values),
                "average_days": round(
                    sum(year_values) / len(year_values), 2
                ),
                "median_days": median(year_values),
            })

        # Final API response
        data = {
            "total_records": total_records,

            "records_with_both_dates": records_with_both_dates,

            "valid_records": valid_records,

            "missing_date_records": missing_date_records,

            "invalid_chronology_records": invalid_chronology_records,

            "average_days": round(
                sum(durations) / valid_records, 2
            ) if valid_records else 0,

            "median_days": median(durations) if valid_records else 0,

            "minimum_days": min(durations) if valid_records else 0,

            "maximum_days": max(durations) if valid_records else 0,

            "duration_distribution": duration_distribution,

            "year_wise_processing": year_wise_processing,
        }

        return Response(data)