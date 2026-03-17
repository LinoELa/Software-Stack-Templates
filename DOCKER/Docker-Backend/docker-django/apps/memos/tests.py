from rest_framework import status
from rest_framework.test import APITestCase

from apps.memos.models import Memo


class MemoApiTests(APITestCase):
    def test_memo_crud_flow(self):
        create_response = self.client.post(
            "/api/v1/memos/",
            {"title": "Primer memo", "content": "Contenido inicial"},
            format="json",
        )

        self.assertEqual(create_response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(create_response.data["success"])
        memo_id = create_response.data["data"]["id"]

        list_response = self.client.get("/api/v1/memos/")
        self.assertEqual(list_response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(list_response.data["data"]), 1)

        patch_response = self.client.patch(
            f"/api/v1/memos/{memo_id}/",
            {"content": "Contenido actualizado"},
            format="json",
        )
        self.assertEqual(patch_response.status_code, status.HTTP_200_OK)
        self.assertEqual(patch_response.data["data"]["content"], "Contenido actualizado")

        delete_response = self.client.delete(f"/api/v1/memos/{memo_id}/")
        self.assertEqual(delete_response.status_code, status.HTTP_200_OK)
        self.assertEqual(delete_response.data["message"], "Memo deleted successfully")
        self.assertFalse(Memo.objects.filter(pk=memo_id).exists())

    def test_validation_error_uses_standard_error_shape(self):
        response = self.client.post(
            "/api/v1/memos/",
            {"title": "", "content": ""},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertFalse(response.data["success"])
        self.assertEqual(response.data["error"]["code"], "validation_error")
