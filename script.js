// Motivação
const quotes = [
    "Hoje vais brilhar! 🌟",
    "Com um sorriso tudo corre melhor! 😄",
    "Passo a passo, chegas longe! 🐾",
    "És capaz de tudo o que quiseres! 🚀",
    "Os pequenos esforços fazem grandes resultados! 💖"
  ];
  
  // Mostrar dia da semana
  const weekdays = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
  document.getElementById("weekday").textContent = weekdays[new Date().getDay()];
  
  // Carregar dados
  let score = parseInt(localStorage.getItem("score")) || 0;
  document.getElementById("score").textContent = score;
  
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  let tasksDone = JSON.parse(localStorage.getItem("tasksDone")) || [];
  
  // Renderizar tarefas
  function renderTasks() {
    const ul = document.getElementById("task-list");
    ul.innerHTML = "";
    tasks.forEach((task, index) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span>${task}</span>
        <div>
          <button class="complete-btn">⭐</button>
          <button class="delete-btn">❌</button>
        </div>
      `;
  
      const completeBtn = li.querySelector(".complete-btn");
      const deleteBtn = li.querySelector(".delete-btn");
  
      if (tasksDone[index]) {
        li.classList.add("completed");
        completeBtn.textContent = "✅";
      }
  
      completeBtn.addEventListener("click", () => {
        if (!tasksDone[index]) {
          tasksDone[index] = true;
          score += 1; // 累积积分
          localStorage.setItem("score", score);
          document.getElementById("score").textContent = score;
          li.classList.add("completed");
          completeBtn.textContent = "✅";
          localStorage.setItem("tasksDone", JSON.stringify(tasksDone));
        }
      });
  
      deleteBtn.addEventListener("click", () => deleteTask(index));
      ul.appendChild(li);
    });
  }
  
  // 删除任务
  function deleteTask(index) {
    tasks.splice(index, 1);
    tasksDone.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("tasksDone", JSON.stringify(tasksDone));
    renderTasks();
  }
  
  // 添加任务
  document.getElementById("addTaskBtn").addEventListener("click", () => {
    const text = document.getElementById("newTaskText").value.trim();
    if (text) {
      tasks.push(text);
      tasksDone.push(false);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      localStorage.setItem("tasksDone", JSON.stringify(tasksDone));
      document.getElementById("newTaskText").value = "";
      renderTasks();
    }
  });
  
  // 每周重置
  document.getElementById("resetWeekBtn").addEventListener("click", () => {
    if (confirm("Desejas começar uma nova semana? As tarefas antigas serão removidas, mas os pontos permanecem!")) {
      tasks = [];
      tasksDone = [];
      localStorage.setItem("tasks", JSON.stringify(tasks));
      localStorage.setItem("tasksDone", JSON.stringify(tasksDone));
      renderTasks();
    }
  });
  
  // Mostrar frase motivadora
  function showRandomQuote() {
    const quote = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById("quote").textContent = quote;
  }
  
  // Inicialização
  showRandomQuote();
  renderTasks();
  