from django.contrib import admin

from apps.memos.models import Memo


@admin.register(Memo)
class MemoAdmin(admin.ModelAdmin):
    list_display = ("id", "title", "created_at", "updated_at")
    search_fields = ("title", "content")
    ordering = ("-created_at",)
