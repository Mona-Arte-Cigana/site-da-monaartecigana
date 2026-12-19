/* Entrada das seções — fade de baixo para cima ao chegar na seção.
   Segurança: o CSS deixa as seções VISÍVEIS por padrão e só as esconde
   depois que este arquivo roda (document.documentElement → "anim").
   Se o arquivo não carregar, JS estiver desligado ou prefers-reduced-motion
   estiver ativo, a classe "anim" nunca é colocada e tudo fica à mostra.

   SEM leitura de geometria de propósito: getBoundingClientRect/innerHeight
   durante o load dispara o audit forced-reflow-insight do Lighthouse
   (154–187 ms medidos em 11/12). O IntersectionObserver entrega os alvos
   já visíveis no primeiro callback, então as seções da dobra entram com a
   própria animação — sem pisco, porque o hero não é .rev. */
(function () {
  var alvos = document.querySelectorAll('.rev');
  if (!alvos.length) return;

  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduz || !('IntersectionObserver' in window)) return; // sem animação

  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('visivel');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -80px 0px' });

  for (var i = 0; i < alvos.length; i++) obs.observe(alvos[i]);

  // por último: ligar a animação só depois de todos observados, para que
  // nenhuma leitura aconteça com o estilo já invalidado
  document.documentElement.classList.add('anim');
})();
