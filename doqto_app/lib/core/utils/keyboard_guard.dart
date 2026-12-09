import 'package:flutter/scheduler.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

/// Keeps the soft keyboard from outliving the text field that opened it.
///
/// Two ways the keyboard gets stuck on a phone, both outside any one screen's
/// control:
///
/// * A route is pushed or popped while a field has focus. The field keeps
///   its [FocusNode] focused in a navigator that is no longer on top (or no
///   longer exists), and iOS and Android leave the keypad up over the new
///   screen with no return key to close it.
/// * A tab switch in the shell. The old tab's field stays focused inside the
///   offstage [IndexedStack] branch, so the keyboard covers the new tab.
///
/// One [KeyboardGuard] on every navigator (the root and each shell branch)
/// handles the first case; [dismissKeyboard] from the tab bar handles the
/// second. Both only ever *drop* focus, so a screen that wants the keyboard
/// (a chat composer, a search field with autofocus) asks for it again as
/// usual and is unaffected.
class KeyboardGuard extends NavigatorObserver {
  @override
  void didPush(Route<dynamic> route, Route<dynamic>? previousRoute) {
    // Dialogs, sheets and menus float over the field: leave the keyboard
    // alone for them (a mention picker over a composer is one of these).
    if (route is PageRoute) dismissKeyboard();
  }

  @override
  void didPop(Route<dynamic> route, Route<dynamic>? previousRoute) {
    if (route is PageRoute) _sweepAfterFrame();
  }

  @override
  void didRemove(Route<dynamic> route, Route<dynamic>? previousRoute) {
    if (route is PageRoute) _sweepAfterFrame();
  }

  /// After the popped page is gone, hide the keyboard unless the page now on
  /// top has an editable field focused (it may have had one all along, in
  /// which case the keyboard is rightly back for it).
  void _sweepAfterFrame() {
    SchedulerBinding.instance.addPostFrameCallback((_) {
      final focus = FocusManager.instance.primaryFocus;
      final context = focus?.context;
      final editing = context != null &&
          (context.findAncestorStateOfType<EditableTextState>() != null ||
              context.widget is EditableText);
      if (!editing) hideKeyboard();
    });
  }
}

/// Drop focus from whatever field has it and hide the keyboard.
void dismissKeyboard() {
  FocusManager.instance.primaryFocus?.unfocus();
  hideKeyboard();
}

/// Tell the platform to hide the keypad even when no focused field is around
/// to do it (the field was disposed while focused, or lives offstage).
void hideKeyboard() {
  SystemChannels.textInput.invokeMethod<void>('TextInput.hide');
}
