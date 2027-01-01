// 分類篩選：沒有 JavaScript 時按鈕不出現，作品照樣全部看得到
const bar = document.querySelector('.work-filter');
bar.hidden = false;
bar.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
  document.querySelectorAll('.work').forEach((w) => { w.hidden = !!button.dataset.filter && w.dataset.category !== button.dataset.filter; });
});

// 一鍵複製投稿範例；瀏覽器不給複製時，改成幫忙全選讓人自己複製
const copyButton = document.querySelector('.copy-template');
const template = document.getElementById('submit-template');
const status = document.querySelector('.copy-status');
copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(template.textContent);
    status.textContent = '已複製，貼到信裡填一填就好。';
  } catch {
    getSelection().selectAllChildren(template);
    status.textContent = '請長按或按 Ctrl+C 複製反白的文字。';
  }
});
