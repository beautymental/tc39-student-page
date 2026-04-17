const student = {
  fullName: 'Богдан',
  direction: 'Backend / Full-stack веброзробка',
  certification: 'AWS Certified Developer – Associate',
  reason: 'ця сертифікація корисна для створення, розгортання та підтримки сучасних вебзастосунків у хмарі'
};
const trimText = text => text.trim();
const capitalizeText = text => text.charAt(0).toUpperCase() + text.slice(1);
const addDot = text => text.endsWith('.') ? text : `${text}.`;
const normalizeSpaces = text => text.replace(/\s+/g, ' ');
const formattedReason = addDot(capitalizeText(normalizeSpaces(trimText(student.reason))));
const formattedDirection = addDot(trimText(student.direction));
const info = [{
  label: 'Прізвище, ім’я',
  value: student.fullName
}, {
  label: 'Напрямок розвитку',
  value: formattedDirection
}, {
  label: 'Персональна сертифікація',
  value: student.certification
}, {
  label: 'Аргументація',
  value: formattedReason
}];
const infoContainer = document.getElementById('student-info');
infoContainer.innerHTML = `
  <div class="info-list">
    ${info.map(item => `
      <article class="info-item">
        <span class="label">${item.label}</span>
        <span class="value">${item.value}</span>
      </article>
    `).join('')}
  </div>
`;
document.getElementById('feature-demo').textContent = `Результат обробки через pipeline operator: ${formattedReason}`;