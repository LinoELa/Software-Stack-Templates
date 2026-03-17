from django.core.paginator import EmptyPage, Paginator
from rest_framework import status
from rest_framework.exceptions import NotFound
from rest_framework.generics import get_object_or_404
from rest_framework.views import APIView

from apps.common.responses import success_response
from apps.memos.models import Memo
from apps.memos.serializers import (
    MemoCreateSerializer,
    MemoListQuerySerializer,
    MemoSerializer,
    MemoUpdateSerializer,
)
from apps.memos.services import create_memo, delete_memo, list_memos, update_memo


class MemoListCreateView(APIView):
    def get(self, request):
        query_serializer = MemoListQuerySerializer(data=request.query_params)
        query_serializer.is_valid(raise_exception=True)
        query_data = query_serializer.validated_data

        queryset = list_memos(search=query_data.get("search"))
        paginator = Paginator(queryset, query_data["page_size"])

        try:
            page_obj = paginator.page(query_data["page"])
        except EmptyPage as exc:
            raise NotFound("Page not found.") from exc

        serializer = MemoSerializer(page_obj.object_list, many=True)
        total_items = paginator.count
        total_pages = paginator.num_pages if total_items > 0 else 0

        return success_response(
            request=request,
            data=serializer.data,
            meta={
                "page": query_data["page"],
                "page_size": query_data["page_size"],
                "total_items": total_items,
                "total_pages": total_pages,
            },
        )

    def post(self, request):
        serializer = MemoCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        memo = create_memo(validated_data=serializer.validated_data)

        return success_response(
            request=request,
            data=MemoSerializer(memo).data,
            message="Memo created successfully",
            status_code=status.HTTP_201_CREATED,
        )


class MemoDetailView(APIView):
    def get_object(self, pk):
        return get_object_or_404(Memo, pk=pk)

    def get(self, request, pk):
        memo = self.get_object(pk)
        return success_response(request=request, data=MemoSerializer(memo).data)

    def patch(self, request, pk):
        memo = self.get_object(pk)
        serializer = MemoUpdateSerializer(instance=memo, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        memo = update_memo(instance=memo, validated_data=serializer.validated_data)

        return success_response(
            request=request,
            data=MemoSerializer(memo).data,
            message="Memo updated successfully",
        )

    def delete(self, request, pk):
        memo = self.get_object(pk)
        delete_memo(instance=memo)

        return success_response(
            request=request,
            message="Memo deleted successfully",
            status_code=status.HTTP_200_OK,
        )
