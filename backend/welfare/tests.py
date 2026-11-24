from rest_framework.test import APITestCase


class Phase14AnalyticsAPITests(APITestCase):

    def test_date_analytics_api(self):
        response = self.client.get("/api/date-analytics/")

        self.assertEqual(response.status_code, 200)

        data = response.json()

        expected_keys = [
            "total_records",
            "application_dates",
            "verification_dates",
            "approval_dates",
            "payment_dates",
            "date_payment_records",
        ]

        for key in expected_keys:
            self.assertIn(key, data)

    def test_approval_trends_api(self):
        response = self.client.get("/api/approval-trends/")

        self.assertEqual(response.status_code, 200)

        data = response.json()

        self.assertIn("approval_trends", data)
        self.assertIsInstance(data["approval_trends"], list)

    def test_verification_trends_api(self):
        response = self.client.get("/api/verification-trends/")

        self.assertEqual(response.status_code, 200)

        data = response.json()

        self.assertIn("verification_trends", data)
        self.assertIsInstance(data["verification_trends"], list)

    def test_payment_trends_api(self):
        response = self.client.get("/api/payment-trends/")

        self.assertEqual(response.status_code, 200)

        data = response.json()

        self.assertIn("payment_date_trends", data)
        self.assertIn("date_payment_trends", data)

        self.assertIsInstance(data["payment_date_trends"], list)
        self.assertIsInstance(data["date_payment_trends"], list)

    def test_amount_summary_api(self):
        response = self.client.get("/api/amount-summary/")

        self.assertEqual(response.status_code, 200)

        data = response.json()

        self.assertIn("amount_summary", data)

        summary = data["amount_summary"]

        expected_keys = [
            "records_with_amount",
            "total_recorded_amount",
            "average_recorded_amount",
            "minimum_recorded_amount",
            "maximum_recorded_amount",
        ]

        for key in expected_keys:
            self.assertIn(key, summary)

    def test_scheme_amount_distribution_api(self):
        response = self.client.get(
            "/api/scheme-amount-distribution/"
        )

        self.assertEqual(response.status_code, 200)

        data = response.json()

        self.assertIn("scheme_amount_distribution", data)

        distribution = data["scheme_amount_distribution"]

        self.assertIsInstance(distribution, list)

        for item in distribution:
            self.assertIn("scheme_code", item)
            self.assertIn("records_with_amount", item)
            self.assertIn("total_recorded_amount", item)
class Phase15DistrictAnalyticsAPITests(APITestCase):

    def test_district_ranking_api(self):
        response = self.client.get("/api/district-ranking/")

        self.assertEqual(response.status_code, 200)

        data = response.json()

        self.assertIn("district_ranking", data)
        self.assertIsInstance(data["district_ranking"], list)

    def test_district_scheme_distribution_api(self):
        response = self.client.get(
            "/api/district-scheme-distribution/"
        )

        self.assertEqual(response.status_code, 200)

        data = response.json()

        self.assertIn("district_scheme_distribution", data)

        distribution = data["district_scheme_distribution"]

        self.assertIsInstance(distribution, list)

        for item in distribution:
            self.assertIn("distcode", item)
            self.assertIn("scheme_code", item)
            self.assertIn("total_applications", item)

    def test_district_benefit_status_api(self):
        response = self.client.get(
            "/api/district-benefit-status/"
        )

        self.assertEqual(response.status_code, 200)

        data = response.json()

        self.assertIn("district_benefit_status", data)

        distribution = data["district_benefit_status"]

        self.assertIsInstance(distribution, list)

        for item in distribution:
            self.assertIn("distcode", item)
            self.assertIn("benefit_status", item)
            self.assertIn("total_applications", item)

    def test_district_amount_distribution_api(self):
        response = self.client.get(
            "/api/district-amount-distribution/"
        )

        self.assertEqual(response.status_code, 200)

        data = response.json()

        self.assertIn("district_amount_distribution", data)

        distribution = data["district_amount_distribution"]

        self.assertIsInstance(distribution, list)

        for item in distribution:
            self.assertIn("distcode", item)
            self.assertIn("records_with_amount", item)
            self.assertIn("total_recorded_amount", item)
            self.assertIn("average_recorded_amount", item)

    def test_district_insights_api(self):
        response = self.client.get(
            "/api/district-insights/"
        )

        self.assertEqual(response.status_code, 200)

        data = response.json()

        self.assertIn("district_insights", data)

        insights = data["district_insights"]

        expected_keys = [
            "districts_included",
            "highest_application_district",
            "lowest_application_district",
            "highest_recorded_amount_district",
        ]

        for key in expected_keys:
            self.assertIn(key, insights)