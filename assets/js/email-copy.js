document.querySelectorAll('[data-copy-email]').forEach(function (button) {
  button.addEventListener('click', async function () {
    var japanese = document.documentElement.lang === 'ja';
    try {
      await navigator.clipboard.writeText(button.dataset.copyEmail);
      window.alert(japanese ? 'メールアドレスをコピーしました。' : 'email copied!');
    } catch (error) {
      window.prompt(japanese ? 'このメールアドレスをコピーしてください。' : 'Copy this email address:', button.dataset.copyEmail);
    }
  });
});
