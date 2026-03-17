import 'package:flutter/material.dart';
import '../models/memo.dart';

class MemoComposer extends StatefulWidget {
  const MemoComposer({super.key, required this.onSubmit});

  final ValueChanged<MemoDraft> onSubmit;

  @override
  State<MemoComposer> createState() => _MemoComposerState();
}

class _MemoComposerState extends State<MemoComposer> {
  final _formKey = GlobalKey<FormState>();
  final _titleController = TextEditingController();
  final _ownerController = TextEditingController();
  final _laneController = TextEditingController();
  final _summaryController = TextEditingController();
  String _status = 'draft';

  @override
  void dispose() {
    _titleController.dispose();
    _ownerController.dispose();
    _laneController.dispose();
    _summaryController.dispose();
    super.dispose();
  }

  void _submit() {
    if (!_formKey.currentState!.validate()) return;

    widget.onSubmit(
      MemoDraft(
        title: _titleController.text.trim(),
        owner: _ownerController.text.trim(),
        lane: _laneController.text.trim(),
        summary: _summaryController.text.trim(),
        status: _status,
      ),
    );

    _formKey.currentState!.reset();
    _titleController.clear();
    _ownerController.clear();
    _laneController.clear();
    _summaryController.clear();
    setState(() {
      _status = 'draft';
    });
  }

  @override
  Widget build(BuildContext context) {
    return Card(
      elevation: 0,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(28),
        side: const BorderSide(color: Color(0x1F17324D)),
      ),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Compose a new memo',
                style: Theme.of(context).textTheme.titleLarge?.copyWith(
                      fontWeight: FontWeight.w700,
                    ),
              ),
              const SizedBox(height: 12),
              TextFormField(
                controller: _titleController,
                decoration: const InputDecoration(labelText: 'Title'),
                validator: (value) => value == null || value.trim().isEmpty ? 'Title is required' : null,
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: TextFormField(
                      controller: _ownerController,
                      decoration: const InputDecoration(labelText: 'Owner'),
                      validator: (value) =>
                          value == null || value.trim().isEmpty ? 'Owner is required' : null,
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: TextFormField(
                      controller: _laneController,
                      decoration: const InputDecoration(labelText: 'Lane'),
                      validator: (value) =>
                          value == null || value.trim().isEmpty ? 'Lane is required' : null,
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              DropdownButtonFormField<String>(
                value: _status,
                decoration: const InputDecoration(labelText: 'Status'),
                items: const [
                  DropdownMenuItem(value: 'draft', child: Text('Draft')),
                  DropdownMenuItem(value: 'working', child: Text('Working')),
                  DropdownMenuItem(value: 'ready', child: Text('Ready')),
                  DropdownMenuItem(value: 'archived', child: Text('Archived')),
                ],
                onChanged: (value) {
                  if (value == null) return;
                  setState(() {
                    _status = value;
                  });
                },
              ),
              const SizedBox(height: 12),
              TextFormField(
                controller: _summaryController,
                decoration: const InputDecoration(labelText: 'Summary'),
                minLines: 3,
                maxLines: 4,
                validator: (value) =>
                    value == null || value.trim().isEmpty ? 'Summary is required' : null,
              ),
              const SizedBox(height: 16),
              FilledButton(
                onPressed: _submit,
                child: const Text('Save memo'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
