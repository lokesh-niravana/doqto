import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:go_router/go_router.dart';

import 'package:doqto_app/core/utils/keyboard_guard.dart';
import 'package:doqto_app/data/models/conversation.dart';
import 'package:doqto_app/data/models/network_profile.dart';
import 'package:doqto_app/state/chat_state.dart';
import 'package:doqto_app/state/network_state.dart';
import 'package:doqto_app/ui/screens/home/main_shell.dart';

// The keyboard never outlives the field that opened it: switching tabs,
// pushing a screen over a focused field and popping back all put it away.
// (CLAUDE.md: keyboards must always have a way out.)

class _FakeConvs extends ConversationsNotifier {
  @override
  Future<List<Conversation>> build() async => const [];
}

class _FakeInvites extends InvitationsNotifier {
  @override
  Future<List<Invitation>> build() async => const [];
}

/// A screen with a bare TextField (no onTapOutside, on purpose: the guard
/// must work for a field that does nothing for itself).
class _FieldScreen extends StatelessWidget {
  const _FieldScreen({required this.label, this.onNext});
  final String label;
  final VoidCallback? onNext;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Column(children: [
        Text(label),
        const TextField(key: Key('field')),
        if (onNext != null)
          TextButton(onPressed: onNext, child: const Text('Open next')),
      ]),
    );
  }
}

GoRouter _router() => GoRouter(
      initialLocation: '/chats',
      observers: [KeyboardGuard()],
      routes: [
        StatefulShellRoute.indexedStack(
          builder: (_, s, shell) => MainShell(navigationShell: shell),
          branches: [
            StatefulShellBranch(observers: [KeyboardGuard()], routes: [
              GoRoute(
                path: '/chats',
                builder: (ctx, s) => _FieldScreen(
                  label: 'chats',
                  onNext: () => ctx.push('/detail'),
                ),
              ),
            ]),
            StatefulShellBranch(observers: [KeyboardGuard()], routes: [
              GoRoute(path: '/network', builder: (_, s) => const Text('net')),
            ]),
            StatefulShellBranch(observers: [KeyboardGuard()], routes: [
              GoRoute(path: '/groups', builder: (_, s) => const Text('grp')),
            ]),
            StatefulShellBranch(observers: [KeyboardGuard()], routes: [
              GoRoute(path: '/my-org', builder: (_, s) => const Text('org')),
            ]),
          ],
        ),
        GoRoute(
          path: '/detail',
          builder: (_, s) => const Scaffold(body: Text('detail')),
        ),
      ],
    );

Future<void> _pumpApp(WidgetTester tester) async {
  tester.view.physicalSize = const Size(393, 852);
  tester.view.devicePixelRatio = 1.0;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(ProviderScope(
    overrides: [
      conversationsProvider.overrideWith(_FakeConvs.new),
      invitationsProvider.overrideWith(_FakeInvites.new),
    ],
    child: MaterialApp.router(routerConfig: _router()),
  ));
  await tester.pump(const Duration(milliseconds: 400));
}

Future<void> _focusField(WidgetTester tester) async {
  await tester.tap(find.byKey(const Key('field')));
  await tester.pumpAndSettle();
  expect(tester.testTextInput.isVisible, isTrue);
}

void main() {
  testWidgets('switching tabs puts the keyboard away', (tester) async {
    await _pumpApp(tester);
    await _focusField(tester);

    await tester.tap(find.text('Network'));
    await tester.pumpAndSettle();

    expect(tester.testTextInput.isVisible, isFalse);
    expect(FocusManager.instance.primaryFocus?.context?.widget, isNot(isA<EditableText>()));
  });

  testWidgets('pushing a screen over a focused field puts the keyboard away',
      (tester) async {
    await _pumpApp(tester);
    await _focusField(tester);

    await tester.tap(find.text('Open next'));
    await tester.pumpAndSettle();

    expect(find.text('detail'), findsOneWidget);
    expect(tester.testTextInput.isVisible, isFalse);
  });

  testWidgets('popping back to a screen does not bring a stale keyboard with it',
      (tester) async {
    await _pumpApp(tester);
    await _focusField(tester);
    await tester.tap(find.text('Open next'));
    await tester.pumpAndSettle();

    // Simulate the platform having re-shown the keypad on its own (the
    // field's stale focus) — the sweep after the pop must hide it.
    await SystemChannels.textInput.invokeMethod<void>('TextInput.show');
    expect(tester.testTextInput.isVisible, isTrue);
    GoRouter.of(tester.element(find.text('detail'))).pop();
    await tester.pumpAndSettle();

    expect(find.text('chats'), findsOneWidget);
    expect(tester.testTextInput.isVisible, isFalse);
  });
}
