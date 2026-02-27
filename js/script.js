'use strict';

const todoControl = document.querySelector('.todo-control');
const headerInput = document.querySelector('.header-input');
const todoList = document.querySelector('.todo-list');
const todoCompleted = document.querySelector('.todo-completed');

// 6. Подгружаем данные из localStorage при загрузке (с проверкой на наличие)
// Используем JSON.parse для конвертации строки обратно в массив
const toDoData = JSON.parse(localStorage.getItem('toDoData')) || [];

const render = function () {
  todoList.innerHTML = '';
  todoCompleted.innerHTML = '';

  // Перебор массива
  // Добавляем index, чтобы знать, какой элемент удалять
  toDoData.forEach(function (item, index) {
    
    const li = document.createElement('li');

    li.classList.add('todo-item');

    li.innerHTML = '<span class="text-todo">' + item.text + '</span>' +
      '<div class="todo-buttons">' +
      '<button class="todo-remove"></button>' +
      '<button class="todo-complete"></button>' +
      '</div>';
    
    if (item.completed) {
      todoCompleted.append(li);
    } else {
      todoList.append(li);
    }
    
    li.querySelector('.todo-complete').addEventListener('click', function () {
      item.completed = !item.completed;
      render()
    });

    // 4. Удаление дел на кнопку КОРЗИНА
    li.querySelector('.todo-remove').addEventListener('click', function () {
      toDoData.splice(index, 1); // Удаляем 1 элемент по его индексу
      render(); // Перерисовываем и сохраняем
    });
  })

  // 5. Сохраняем массив в localStorage (конвертируем в JSON строку)
  localStorage.setItem('toDoData', JSON.stringify(toDoData));
}

// Вешаем обработчик события submit
todoControl.addEventListener('submit', function (event) {
  event.preventDefault() // Отключаем перезагрузку страницы

  // 3. Проверка: если поле пустое, прерываем выполнение функции
  if (headerInput.value.trim() === '') {
    return;
  }

  // Создаем новый ToDo
  const newToDo = {
    text: headerInput.value,
    completed: false
  }

  // Пушим в массив toDoData
  toDoData.push(newToDo);
  // Очищаем header-input после ввода новой ToDo
  headerInput.value = '';

  render();
});

// Запускаем рендер при первом открытии страницы
render();
