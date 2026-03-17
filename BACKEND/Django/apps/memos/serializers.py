from rest_framework import serializers

from apps.memos.models import Memo


class MemoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Memo
        fields = ("id", "title", "content", "created_at", "updated_at")
        read_only_fields = ("id", "created_at", "updated_at")


class MemoCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Memo
        fields = ("title", "content")


class MemoUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Memo
        fields = ("title", "content")
        extra_kwargs = {
            "title": {"required": False},
            "content": {"required": False},
        }

    def validate(self, attrs):
        if not attrs:
            raise serializers.ValidationError("At least one field must be provided.")
        return attrs


class MemoListQuerySerializer(serializers.Serializer):
    page = serializers.IntegerField(min_value=1, default=1)
    page_size = serializers.IntegerField(min_value=1, max_value=100, default=10)
    search = serializers.CharField(required=False, allow_blank=False, max_length=120)
