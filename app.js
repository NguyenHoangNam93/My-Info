const profileSummary = 'Nam Nguyen Hoang — Game Developer. Unity is my primary engine; I can also work with Unreal Engine when required. 5+ years of broad, hands-on game development experience across diverse products, from hypercasual and casual to midcore and blockchain, with the technical versatility to contribute to large-scale and AAA projects. Full-cycle capabilities across architecture, gameplay, rendering and graphics, UI/UX, optimization, online and real-time systems, tooling, SDK integrations, analytics, monetization and build automation. Experience working with industry partners including Voodoo, Homa and Meta. Based in Vietnam (UTC+7), available for remote part-time and project-based work. Contact: namnh021293@gmail.com | linkedin.com/in/hoangnam93/';
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast'); toast.textContent = message;
  toast.classList.add('visible'); clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2800);
}
document.querySelectorAll('[data-print]').forEach(button => button.addEventListener('click', () => window.print()));
document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(profileSummary); }
  catch {
    const field=document.createElement('textarea');field.value=profileSummary;field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);
    field.select();const copied=document.execCommand('copy');field.remove();if(!copied){showToast('Unable to copy. Please select the résumé text manually.');return;}
  }
  showToast('Professional summary copied.');
}));
