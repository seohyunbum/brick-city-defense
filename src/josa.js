/* =========================================================================
 * josa.js — 이름 뒤에 붙는 조사를 받침에 맞춘다 (순수 함수)
 *   josa('살랑이', '을/를') = '살랑이를' · josa('물참방', '을/를') = '물참방을'
 * ========================================================================= */
(function (L) {
  'use strict';

  const GA = 44032;          // '가'
  const HANGUL = 11172;      // 한글 글자 수

  /** pair = '받침 있을 때/없을 때' */
  L.josa = function (word, pair) {
    const forms = pair.split('/');
    const code = word.charCodeAt(word.length - 1) - GA;
    const closed = code >= 0 && code < HANGUL && code % 28 !== 0;
    return word + (closed ? forms[0] : forms[1]);
  };
})(window.LEGO);
