class MemoDraft {
  MemoDraft({
    required this.title,
    required this.owner,
    required this.lane,
    required this.summary,
    required this.status,
  });

  final String title;
  final String owner;
  final String lane;
  final String summary;
  final String status;
}

class Memo {
  Memo({
    required this.id,
    required this.title,
    required this.owner,
    required this.lane,
    required this.summary,
    required this.status,
    required this.updatedAt,
  });

  final String id;
  final String title;
  final String owner;
  final String lane;
  final String summary;
  final String status;
  final DateTime updatedAt;

  String get nextStatus {
    switch (status) {
      case 'draft':
        return 'working';
      case 'working':
        return 'ready';
      case 'ready':
        return 'archived';
      default:
        return 'draft';
    }
  }

  Memo copyWith({
    String? title,
    String? owner,
    String? lane,
    String? summary,
    String? status,
    DateTime? updatedAt,
  }) {
    return Memo(
      id: id,
      title: title ?? this.title,
      owner: owner ?? this.owner,
      lane: lane ?? this.lane,
      summary: summary ?? this.summary,
      status: status ?? this.status,
      updatedAt: updatedAt ?? this.updatedAt,
    );
  }

  static Memo createFromDraft(MemoDraft draft) {
    return Memo(
      id: '${draft.title.toLowerCase().replaceAll(' ', '-')}-${DateTime.now().millisecondsSinceEpoch}',
      title: draft.title,
      owner: draft.owner,
      lane: draft.lane,
      summary: draft.summary,
      status: draft.status,
      updatedAt: DateTime.now(),
    );
  }

  static final List<Memo> demoMemos = [
    Memo(
      id: 'memo-1',
      title: 'Polish the onboarding cards',
      owner: 'Lina',
      lane: 'UX',
      summary: 'Reduce the number of cards and make the first action obvious above the fold.',
      status: 'ready',
      updatedAt: DateTime(2026, 3, 17, 8, 30),
    ),
    Memo(
      id: 'memo-2',
      title: 'Clarify API health details',
      owner: 'Jon',
      lane: 'Platform',
      summary: 'Document what the health route checks and keep the response shape aligned with the starter.',
      status: 'working',
      updatedAt: DateTime(2026, 3, 17, 10, 0),
    ),
    Memo(
      id: 'memo-3',
      title: 'Archive the January concept',
      owner: 'Marta',
      lane: 'Research',
      summary: 'Keep the notes, but move the experiment out of the active board.',
      status: 'archived',
      updatedAt: DateTime(2026, 3, 16, 17, 40),
    ),
  ];
}
