const sideMenu = document.querySelector('aside');
const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-btn');

const darkMode = document.querySelector('.dark-mode');

menuBtn.addEventListener('click', () => {
    sideMenu.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
    sideMenu.style.display = 'none';
});

darkMode.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode-variables');
    darkMode.querySelector('span:nth-child(1)').classList.toggle('active');
    darkMode.querySelector('span:nth-child(2)').classList.toggle('active');
})



Orders.forEach(order => {
    const tr = document.createElement('tr');
    const trContent = `
        <td>${order.productName}</td>
        <td>${order.productNumber}</td>
        <td>${order.paymentStatus}</td>
        <td class="${order.status === 'Declined' ? 'danger' : order.status === 'Pending' ? 'warning' : 'primary'}">${order.status}</td>
        <td class="primary">Details</td>
    `;
    tr.innerHTML = trContent;
    document.querySelector('table tbody').appendChild(tr);
});


document.addEventListener("DOMContentLoaded", () => {
    const token = localStorage.getItem("jwt_token");
  
    if (!token) {
      Swal.fire({
        position: 'center',
        icon: 'error',
        title: 'Usuário não autenticado.',
        showConfirmButton: false,
        timer: 3000
      });
      return;
    }
  
    fetch("../../../../SCDAIPIAL/Back-End/controllers/get_total_alunos.php", {
      method: "GET",
      headers: {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json"
      }
    })
    .then(response => {
      if (!response.ok) {
        throw new Error("Erro HTTP: " + response.status);
      }
      return response.json();
    })
    .then(data => {
      if (data.error) {
        Swal.fire({
          position: 'center',
          icon: 'error',
          title: data.error,
          showConfirmButton: false,
          timer: 3000
        });
        return;
      }
  
      const totalAlunos = data.total_alunos;
      const percentagem = data.percentagem;
  
      const totalElement = document.getElementById(".progresss");
      const percentElement = document.getElementById(".percentage");
      const circle = document.querySelector("svg circle");
  
      if (totalElement) totalElement.textContent = totalAlunos;
      if (percentElement) percentElement.textContent = `${percentagem}%`;
  
      if (circle) {
        const raio = 36;
        const circunferencia = 2 * Math.PI * raio;
  
        circle.style.strokeDasharray = `${circunferencia}`;
        circle.style.strokeDashoffset = `${circunferencia - (percentagem / 100) * circunferencia}`;
      }
    })
    .catch(error => {
      console.error("Erro ao buscar total de alunos:", error);
      Swal.fire({
        position: 'center',
        icon: 'error',
        title: 'Erro ao carregar os dados de alunos.',
        showConfirmButton: false,
        timer: 3000
      });
    });
  });
  