// Minimal shim for web: emulate React Native's codegenNativeCommands by
// returning a no-op commands object.

export default function codegenNativeCommands() {
  return {
    // Any command invoked will be a no-op on web.
  };
}