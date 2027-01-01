import 'dart:js_interop';

import 'package:material_ui/material_ui.dart';

// 网页仅转发固定命令。计数和重绘由 Flutter 完成。
@JS('bindCounter')
external void bindCounter(JSFunction callback);

void main() => runApp(
  MaterialApp(
    debugShowCheckedModeBanner: false,
    theme: ThemeData.light(),
    darkTheme: ThemeData.dark(),
    home: const BridgeCounter(),
  ),
);

class BridgeCounter extends StatefulWidget {
  const BridgeCounter({super.key});

  @override
  State<BridgeCounter> createState() => _BridgeCounterState();
}

class _BridgeCounterState extends State<BridgeCounter> {
  int count = 0;

  @override
  void initState() {
    super.initState();
    bindCounter(increment.toJS);
  }

  int increment() {
    if (mounted) {
      setState(() {
        count++;
      });
    }
    return count;
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Scaffold(
      backgroundColor: theme.colorScheme.primaryContainer,
      body: Center(
        child: FittedBox(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Text('Flutter Web'),
              Text(
                '$count',
                style: theme.textTheme.displayLarge,
              ),
              FilledButton(
                onPressed: increment,
                child: const Text('+1'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
