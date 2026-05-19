const todolist =[{name : 'rahul',duedate : '23'},{name :'amala',duedate :'3345'}];

function addtodo(){

    const inputElement=document.querySelector('.js-name');
    const name=inputElement.value;

    const inputdate=document.querySelector('.js-duedate')
    const duedate=inputdate.value;

     todolist.push({
    name :name,
    duedate : duedate
  });
  inputElement.value='';
  inputdate.value='';
  renderTodolist();
}
function renderTodolist(){
  let todolistHTML ='';
  for(let i=0;i<todolist.length;i++){

 const todoObject = todolist[i];
  const name=todoObject.name;
  const duedate=todoObject.duedate;
  const html=  `
  <div>${name}</div>
  <div>${duedate}</div>
  <button onclick="todolist.splice(${i},1);
  renderTodolist();"
  class="delete-todo-button">delete</button>`;
  todolistHTML+= html;
}
document.querySelector('.js-to-list').innerHTML=todolistHTML;
}
