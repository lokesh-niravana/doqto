import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:go_router/go_router.dart';

import 'package:doqto_app/core/di/providers.dart';
import 'package:doqto_app/core/enums/app_enums.dart';
import 'package:doqto_app/data/api/api_client.dart';
import 'package:doqto_app/data/models/network_profile.dart';
import 'package:doqto_app/data/repositories/network_repository.dart';
import 'package:doqto_app/state/network_state.dart';
import 'package:doqto_app/ui/screens/network/network_tab_screen.dart';

// "Recommended for you" after a request is sent: the card leaves, the next
// card moves up as Connect (never inheriting the sent card's Pending), and a
// doctor you already asked shows Pending from the start.

PersonCard _p(String id, String name) => PersonCard(
      id: id,
      fullName: name,
      headline: null,
      specialty: 'Cardiology',
      locationLabel: 'Leawood, KS',
      avatarColor: null,
      avatarUrl: null,
      avatarPresignedUrl: null,
      degree: ConnectionDegree.out,
      mutualCount: 0,
      reason: 'specialty',
    );

Invitation _sentTo(String id) => Invitation(
      id: 'inv-$id',
      sender: null,
      recipient: InvitationParty(id: id, fullName: 'Dr $id'),
      status: InvitationStatus.pending,
      message: null,
      createdAt: DateTime(2026, 11, 27),
    );

class _NoInvitations extends InvitationsNotifier {
  @override
  Future<List<Invitation>> build() async => const [];
}

class _OneConnection extends ConnectionsNotifier {
  @override
  Future<List<PersonCard>> build() async => [_p('z', 'Dr Friend')];
}

class _Repo extends NetworkRepository {
  _Repo({this.alreadySent = const []}) : super(ApiClient());
  final List<String> alreadySent;
  final sent = <String>[];
  bool failWithExisting = false;

  @override
  Future<CursorPage<PersonCard>> suggestions({String? cursor, int? limit}) async =>
      CursorPage([_p('a', 'Dr Alpha'), _p('b', 'Dr Bravo'), _p('c', 'Dr Charlie')], null);

  @override
  Future<Invitation> sendInvitation(String recipientId, {String? message}) async {
    if (failWithExisting) throw ApiException('invitation_exists', status: 409);
    sent.add(recipientId);
    return _sentTo(recipientId);
  }

  @override
  Future<CursorPage<Invitation>> listInvitations({
    String direction = 'received',
    String status = 'pending',
    String? cursor,
  }) async =>
      CursorPage(
        direction == 'sent' ? [for (final id in [...alreadySent, ...sent]) _sentTo(id)] : [],
        null,
      );
}

Future<void> _pump(WidgetTester tester, _Repo repo) async {
  tester.view.physicalSize = const Size(1170, 2532);
  tester.view.devicePixelRatio = 3;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(ProviderScope(
    overrides: [
      invitationsProvider.overrideWith(_NoInvitations.new),
      connectionsProvider.overrideWith(_OneConnection.new),
      networkRepositoryProvider.overrideWithValue(repo),
    ],
    child: MaterialApp.router(
      routerConfig: GoRouter(
        initialLocation: '/network',
        routes: [
          GoRoute(path: '/network', builder: (_, _) => const NetworkTabScreen()),
        ],
      ),
    ),
  ));
  await tester.pumpAndSettle();
}

/// The Connect/Pending pill in the same row as [name].
Finder _pillOf(String name) => find.descendant(
      of: find.ancestor(of: find.text(name), matching: find.byType(Row)).first,
      matching: find.byType(TextButton),
    );

void main() {
  testWidgets('sending to the top card: it leaves and the next card is still Connect',
      (tester) async {
    final repo = _Repo();
    await _pump(tester, repo);
    expect(find.text('Connect'), findsNWidgets(3));

    await tester.tap(find.descendant(of: _pillOf('Dr Alpha'), matching: find.text('Connect')));
    await tester.pumpAndSettle();

    expect(repo.sent, ['a']);
    expect(find.text('Dr Alpha'), findsNothing);
    // Dr Bravo moved into Dr Alpha's slot and must not show Alpha's Pending.
    expect(find.text('Pending'), findsNothing);
    expect(find.text('Connect'), findsNWidgets(2));
  });

  testWidgets('a doctor already asked (earlier session) shows Pending, not Connect',
      (tester) async {
    final repo = _Repo(alreadySent: ['b']);
    await _pump(tester, repo);
    // The sent list loads on first use of the pill.
    await tester.pumpAndSettle();

    expect(find.descendant(of: _pillOf('Dr Bravo'), matching: find.text('Pending')),
        findsOneWidget);
    expect(find.text('Connect'), findsNWidgets(2));
    // Pending is not tappable: no second request goes out.
    await tester.tap(_pillOf('Dr Bravo'), warnIfMissed: false);
    await tester.pumpAndSettle();
    expect(repo.sent, isEmpty);
  });

  testWidgets('"invitation_exists" from the server reads as sent, not as an error',
      (tester) async {
    final repo = _Repo()..failWithExisting = true;
    await _pump(tester, repo);

    await tester.tap(find.descendant(of: _pillOf('Dr Charlie'), matching: find.text('Connect')));
    await tester.pumpAndSettle();

    // The stale card goes; no red error banner.
    expect(find.text('Dr Charlie'), findsNothing);
    expect(find.text('Connect'), findsNWidgets(2));
    expect(find.text('Pending'), findsNothing);
  });
}
