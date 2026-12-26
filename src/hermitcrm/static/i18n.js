/*
  t("...") — the strings the static scripts print, in the language of the page.

  The page carries the dictionary: base.html renders js_catalog() (hermitcrm.i18n)
  into a JSON script tag, and this file turns it into a lookup with the English
  string as the fallback. Load it before any script that calls t().
*/
(function () {
  'use strict';
  var node = document.getElementById('i18n');
  var dictionary = {};
  try { dictionary = JSON.parse((node && node.textContent) || '{}'); } catch (err) {}
  window.t = function (text) {
    return Object.prototype.hasOwnProperty.call(dictionary, text) ? dictionary[text] : text;
  };
})();
