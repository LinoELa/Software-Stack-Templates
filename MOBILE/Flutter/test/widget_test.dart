import 'package:flutter_test/flutter_test.dart';
import 'package:signal_deck_flutter/app/app.dart';

void main() {
  testWidgets('renders starter title', (tester) async {
    await tester.pumpWidget(const SignalDeckApp());

    expect(find.text('Signal Deck'), findsOneWidget);
  });
}
