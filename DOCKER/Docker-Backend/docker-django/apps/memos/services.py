from django.db.models import Q

from apps.memos.models import Memo


def list_memos(*, search=None):
    queryset = Memo.objects.all()

    if search:
        queryset = queryset.filter(Q(title__icontains=search) | Q(content__icontains=search))

    return queryset


def create_memo(*, validated_data):
    return Memo.objects.create(**validated_data)


def update_memo(*, instance, validated_data):
    for field, value in validated_data.items():
        setattr(instance, field, value)

    update_fields = list(validated_data.keys()) + ["updated_at"]
    instance.save(update_fields=update_fields)
    return instance


def delete_memo(*, instance):
    instance.delete()
