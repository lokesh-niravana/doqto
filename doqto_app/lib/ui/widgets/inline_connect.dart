import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/constants/strings.dart';
import '../../core/tokens/colors.dart';
import '../../core/utils/error_messages.dart';
import '../../state/network_state.dart';
import 'primary_button.dart';

/// A minimal connect affordance for a person row (search, suggestions).
/// PersonCard carries only a degree (not the full relationship), so the pill
/// reads "already requested" from the signed-in doctor's pending *sent*
/// invitations ([sentInvitationsProvider]) and flips to Pending optimistically
/// on tap, sending through [SentInvitationsNotifier.send] so the Sent list,
/// suggestions and any open profile update too; rolls back + error-haptics on
/// failure. The full state machine (accept / withdraw) lives on the profile
/// screen via ConnectButton.
///
/// The state is keyed by [userId], never by the widget's slot in a list: a
/// row that moves up after a neighbour is removed must not inherit its
/// neighbour's Pending.
class InlineConnect extends ConsumerStatefulWidget {
  final String userId;
  const InlineConnect({
    super.key,
    required this.userId,
    this.onSent,
    this.compact = false,
  });

  /// A small pill instead of a full button, for rows where the name and the
  /// line under it need the width (suggestions).
  final bool compact;

  /// Called once the invitation is sent (e.g. to hide a suggestion later).
  final VoidCallback? onSent;

  @override
  ConsumerState<InlineConnect> createState() => InlineConnectState();
}

class InlineConnectState extends ConsumerState<InlineConnect> {
  /// The user id the optimistic flag below was set for. If the framework
  /// reuses this State for another person's row, the flag is ignored.
  String? _pendingFor;
  bool _busy = false;

  bool get _optimisticPending => _pendingFor == widget.userId;

  Future<void> _connect() async {
    if (_busy || _optimisticPending) return;
    final userId = widget.userId;
    setState(() {
      _pendingFor = userId; // optimistic
      _busy = true;
    });
    try {
      await ref.read(sentInvitationsProvider.notifier).send(userId);
      widget.onSent?.call();
      if (mounted) {
        setState(() => _busy = false);
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text(Strings.netInviteSentToast)),
        );
      }
    } catch (e) {
      HapticFeedback.heavyImpact();
      if (mounted) {
        setState(() {
          if (_pendingFor == userId) _pendingFor = null;
          _busy = false;
        });
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(
          content: Text(ErrorMessages.forApi(e)),
          backgroundColor: AppColors.red,
        ));
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    // A request that already exists server-side (sent from search, from the
    // profile, or in an earlier session) shows as Pending here too.
    final sentTo = ref.watch(sentInvitationsProvider.select(
      (s) => s.valueOrNull?.any((i) => i.recipient?.id == widget.userId) ?? false,
    ));
    final pending = _optimisticPending || sentTo;
    if (widget.compact) {
      // No fixed height, so the label grows with the user's text size
      // instead of clipping. The pill still draws 34pt tall; the padded tap
      // target makes the hit area 48pt around it.
      return TextButton(
        onPressed: pending ? null : _connect,
        style: TextButton.styleFrom(
          padding: const EdgeInsets.symmetric(horizontal: 14),
          minimumSize: const Size(0, 34),
          tapTargetSize: MaterialTapTargetSize.padded,
          backgroundColor: pending ? AppColors.gray100 : AppColors.medBlue,
          foregroundColor: AppColors.white,
          disabledForegroundColor: AppColors.gray600,
          shape: const StadiumBorder(),
          textStyle: const TextStyle(fontWeight: FontWeight.w600, fontSize: 14),
        ),
        child: Text(pending ? Strings.netPending : Strings.netConnect),
      );
    }
    if (pending) {
      return AppButton(
        label: Strings.netPending,
        variant: AppButtonVariant.secondary,
        loading: _busy,
        onPressed: null,
      );
    }
    return AppButton(
      label: Strings.netConnect,
      icon: Icons.person_add_alt_1,
      onPressed: _connect,
    );
  }
}
