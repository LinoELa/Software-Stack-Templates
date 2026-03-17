import 'package:flutter/material.dart';
import '../models/memo.dart';
import '../widgets/memo_card.dart';
import '../widgets/memo_composer.dart';

class SignalDeckApp extends StatelessWidget {
  const SignalDeckApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'Signal Deck',
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF0F766E),
          brightness: Brightness.light,
        ),
        scaffoldBackgroundColor: const Color(0xFFF5EFE8),
        textTheme: Theme.of(context).textTheme.apply(
              bodyColor: const Color(0xFF17324D),
              displayColor: const Color(0xFF17324D),
            ),
      ),
      home: const MemoBoardScreen(),
    );
  }
}

class MemoBoardScreen extends StatefulWidget {
  const MemoBoardScreen({super.key});

  @override
  State<MemoBoardScreen> createState() => _MemoBoardScreenState();
}

class _MemoBoardScreenState extends State<MemoBoardScreen> {
  final TextEditingController _searchController = TextEditingController();
  final List<Memo> _memos = Memo.demoMemos;
  String _statusFilter = 'all';

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  List<Memo> get _visibleMemos {
    final query = _searchController.text.trim().toLowerCase();

    return _memos.where((memo) {
      final matchesQuery = query.isEmpty ||
          '${memo.title} ${memo.summary} ${memo.owner} ${memo.lane}'
              .toLowerCase()
              .contains(query);
      final matchesStatus = _statusFilter == 'all' || memo.status == _statusFilter;
      return matchesQuery && matchesStatus;
    }).toList();
  }

  void _addMemo(MemoDraft draft) {
    setState(() {
      _memos.insert(0, Memo.createFromDraft(draft));
    });
  }

  void _cycleStatus(String id) {
    setState(() {
      final index = _memos.indexWhere((memo) => memo.id == id);
      if (index == -1) return;
      _memos[index] = _memos[index].copyWith(
        status: _memos[index].nextStatus,
        updatedAt: DateTime.now(),
      );
    });
  }

  void _removeMemo(String id) {
    setState(() {
      _memos.removeWhere((memo) => memo.id == id);
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Signal Deck',
                style: Theme.of(context).textTheme.headlineMedium?.copyWith(
                      fontWeight: FontWeight.w800,
                    ),
              ),
              const SizedBox(height: 8),
              Text(
                'Flutter starter with a memo board, clean cards, and a focused Material 3 baseline.',
                style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                      color: const Color(0xFF5D6C7C),
                    ),
              ),
              const SizedBox(height: 20),
              MemoComposer(onSubmit: _addMemo),
              const SizedBox(height: 20),
              Row(
                children: [
                  Expanded(
                    child: TextField(
                      controller: _searchController,
                      onChanged: (_) => setState(() {}),
                      decoration: const InputDecoration(
                        hintText: 'Search memos',
                        prefixIcon: Icon(Icons.search),
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),
                  DropdownButton<String>(
                    value: _statusFilter,
                    items: const [
                      DropdownMenuItem(value: 'all', child: Text('All')),
                      DropdownMenuItem(value: 'draft', child: Text('Draft')),
                      DropdownMenuItem(value: 'working', child: Text('Working')),
                      DropdownMenuItem(value: 'ready', child: Text('Ready')),
                      DropdownMenuItem(value: 'archived', child: Text('Archived')),
                    ],
                    onChanged: (value) {
                      if (value == null) return;
                      setState(() {
                        _statusFilter = value;
                      });
                    },
                  ),
                ],
              ),
              const SizedBox(height: 20),
              Expanded(
                child: _visibleMemos.isEmpty
                    ? const Center(
                        child: Text('No memos match the current filters.'),
                      )
                    : ListView.separated(
                        itemCount: _visibleMemos.length,
                        separatorBuilder: (_, __) => const SizedBox(height: 12),
                        itemBuilder: (context, index) {
                          final memo = _visibleMemos[index];
                          return MemoCard(
                            memo: memo,
                            onCycleStatus: () => _cycleStatus(memo.id),
                            onRemove: () => _removeMemo(memo.id),
                          );
                        },
                      ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
