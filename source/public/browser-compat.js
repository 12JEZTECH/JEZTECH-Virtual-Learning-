/* Load before classroom modules. Keep this bootstrap in classic JavaScript. */
(function () {
  'use strict';
  // Use only cryptographically secure randomness. Never substitute Math.random.
  if (typeof crypto !== 'undefined' && !crypto.randomUUID && crypto.getRandomValues) {
    try {
      Object.defineProperty(crypto, 'randomUUID', { configurable: true, value: function () {
        var bytes = new Uint8Array(16);
        crypto.getRandomValues(bytes);
        bytes[6] = (bytes[6] & 15) | 64;
        bytes[8] = (bytes[8] & 63) | 128;
        var hex = [];
        for (var i = 0; i < bytes.length; i++) hex.push(('0' + bytes[i].toString(16)).slice(-2));
        return hex.slice(0,4).join('') + '-' + hex.slice(4,6).join('') + '-' + hex.slice(6,8).join('') + '-' + hex.slice(8,10).join('') + '-' + hex.slice(10).join('');
      }});
    } catch (_) { /* Leave restricted browser objects untouched. */ }
  }
  if (typeof AbortSignal !== 'undefined' && typeof AbortController !== 'undefined' && !AbortSignal.timeout) {
    try {
      Object.defineProperty(AbortSignal, 'timeout', { configurable: true, value: function (milliseconds) {
        var controller = new AbortController();
        setTimeout(function () { controller.abort(); }, milliseconds);
        return controller.signal;
      }});
    } catch (_) { /* Native support is preferred. */ }
  }
}());
