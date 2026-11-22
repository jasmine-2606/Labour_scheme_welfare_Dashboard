from django.db.models import Count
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