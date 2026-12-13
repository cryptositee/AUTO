 const input = document.getElementById('reviewInput');
  const button = document.getElementById('sendBtn');
  const message = document.getElementById('statusMessage');

  button.addEventListener('click', function() {
    
    const text = input.value.trim();

    if (text === '') {
      
      message.textContent = 'Пожалуйста, введите текст отзыва!';
      message.style.color = 'red';
      return; 
    }

   
    message.textContent = 'Отзыв отправлен!';
    message.style.color = 'green';
    input.value = ''; 
  });