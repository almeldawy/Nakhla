/* Pont avec l'application Android (APK). Sans aucun effet dans un navigateur. */
(function () {
  var A = window.NakhlaAndroid; if (!A) return;
  window.NAKHLA_APK = true;
  // Voix : les WebView Android n'ont pas la synthèse vocale du navigateur → voix arabe du téléphone
  if (!('speechSynthesis' in window)) {
    var L = {};
    var voices = function () { try { return A.hasArabic() ? [{ lang: 'ar-SA', name: 'Voix arabe du téléphone', localService: true, default: true, voiceURI: 'android-ar' }] : [] } catch (e) { return [] } };
    window.SpeechSynthesisUtterance = function (t) { this.text = t; this.lang = 'ar-SA'; this.rate = 1 };
    var ss = {
      getVoices: voices, speaking: false, pending: false, paused: false,
      speak: function (u) { try { A.speak(String(u.text), u.rate || 1) } catch (e) { } },
      cancel: function () { try { A.stopSpeak() } catch (e) { } }, pause: function () { }, resume: function () { },
      addEventListener: function (e, f) { (L[e] = L[e] || []).push(f) },
      removeEventListener: function (e, f) { L[e] = (L[e] || []).filter(function (x) { return x !== f }) }
    };
    Object.defineProperty(window, 'speechSynthesis', { value: ss, configurable: true });
    window.addEventListener('nakhla-tts', function () { (L.voiceschanged || []).forEach(function (f) { try { f() } catch (e) { } }) });
  }
  // Bouton Retour d'Android : ferme une fenêtre, quitte une séance, revient au parcours, sinon quitte l'appli
  window.nakhlaBack = function () {
    try {
      var ov = document.querySelectorAll('.ov'); if (ov.length) { ov[ov.length - 1].remove(); return true }
      if (document.querySelector('.ex')) { var x = document.querySelector('#x'); if (x) { x.click(); return true } }
      if (document.querySelector('.end')) { var c = document.querySelector('#c'); if (c) { c.click(); return true } }
      var cur = document.querySelector('nav button.on, nav button[aria-current="page"]');
      if (cur && cur.dataset.t !== 'path') { var b = document.querySelector('nav button[data-t="path"]'); if (b) { b.click(); return true } }
    } catch (e) { }
    return false;
  };
})();
