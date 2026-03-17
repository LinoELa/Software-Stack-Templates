from django.urls import path

from apps.memos.views import MemoDetailView, MemoListCreateView

urlpatterns = [
    path("memos/", MemoListCreateView.as_view(), name="memo-list-create"),
    path("memos/<int:pk>/", MemoDetailView.as_view(), name="memo-detail"),
]
