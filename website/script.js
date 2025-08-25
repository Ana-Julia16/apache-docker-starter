(function () {
  const btn = document.getElementById('btn-msg');
  const out = document.getElementById('mensagem');

  function show(msg) {
    out.textContent = msg;
  }

  btn?.addEventListener('click', () => {
    const now = new Date();
    show(`Você clicou! 🎉 Agora são ${now.toLocaleTimeString()}!`);
  });
})();
