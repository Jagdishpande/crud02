const todoForm = document.getElementById('todoForm')
const todoItemControl = document.getElementById('todoItemControl')
const todosContainer = document.getElementById('todosContainer')
const iscompletedControl = document.getElementById('iscompletedControl')
const addTodoBtn = document.getElementById('addTodoBtn')
const updateTodoBtn = document.getElementById('updateTodoBtn')
const addTaskTitle = document.getElementById('addTaskTitle')

let todosArr = []

//here we have stored data in local storage using set method
// let todosArr = [
//     {todoItem : "Js", todoId : '123', iscompleted : true},
//     {todoItem : "Ts", todoId : '124', iscompleted : true}
// ]

// localStorage.setItem('todosArr', JSON.stringify(todosArr))

//here we get data from local storage using get method using key
if(localStorage.getItem('todosArr')){
    todosArr = JSON.parse(localStorage.getItem('todosArr'))
}
console.log(todosArr)


// 1) Read // first step//////////////////////////////////////////////////////////////////////
function createList(arr) {
    let result = '';
    arr.forEach((ele =>{
        result += `<li class="list-group-item d-flex justify-content-between" id= "${ele.todoId}">
                   <strong>
                   ${ele.todoItem}
                   </strong>
                    <div>
                     <button class="btn btn-sm btn-outline-info" onclick = "onEdit(this)">edit</button>
                     <button class="btn btn-sm btn-outline-danger" onclick = "onDelete(this)">Remove</button>
                    </div>
                </li>
                `
    }))
    todosContainer.innerHTML = result
}
createList(todosArr)
//////////////////////////////////////////////////////////////////////////////////////////////

// 2)Cread Add new todo // second step ///////////////////////////////////////////////////////
function onTodoAdd(eve){
    eve.preventDefault();
    let  todoObj = {
        todoItem : todoItemControl.value,
        isCompleted : iscompletedControl.value === 'yes', //? true : false, no read to write turnery
        todoId : crypto.randomUUID()
    }
    console.log(todoObj)
    todoForm.reset();
    todosArr.unshift(todoObj)

    localStorage.setItem('todosArr', JSON.stringify(todosArr))

    //createList(todosArr)// Instead of calling templating function 
    // we have to create a single Li and prepend it in Ul

    let li = document.createElement('li');
    li.classList.add("list-group-item", "d-flex", "justify-content-between")
    li.id = todoObj.todoId;
    li.innerHTML = `
                   <strong>
                   ${todoObj.todoItem}
                   </strong>
                    <div>
                     <button class="btn btn-sm btn-outline-info" onclick = "onEdit(this)">edit</button>
                     <button class="btn btn-sm btn-outline-danger" onclick = "onDelete(this)">Remove</button>
                    </div>
                    `
    todosContainer.prepend(li)
    Swal.fire({
        title : 'New todo item created successfully !!!',
        timer : 3000
    })
}
/////////////////////////////////////////////////////////////////////////////////////////////

//3)Delete / Remove // third step 
function onDelete(ele){
 let Remove_Id = ele.closest('li').id;
 Swal.fire({
  title: `Do you want to remove the todo with id ${Remove_Id}`,
  showDenyButton: true,
  showCancelButton: false,
  confirmButtonText: "Confirm",
  denyButtonText: `Don't remove`
}).then((result)=>{
    console.log(result)
    if(result.isConfirmed){
    let removeIndex = todosArr.findIndex(t => t.todoId == Remove_Id)
    todosArr.splice(removeIndex, 1);
    localStorage.setItem('todosArr', JSON.stringify(todosArr));
    ele.closest('li').remove()

    Swal.fire({
        title : `The blog with Id no ${Remove_Id} is removed successfully`,
        icon : 'success',
        timer : 3000
    })
    }
})
}


//////////////////////////////////////////////////////////////////////////////////////
//The below code is working fine and above code we are doing with confirm box from sweet-alert
//function onDelete(ele){
    // let Remove_Id = ele.closest('li').id
    // let removeIndex = todosArr.findIndex(t => t.todoId == Remove_Id)
    // todosArr.splice(removeIndex, 1);
    // localStorage.setItem('todosArr', JSON.stringify(todosArr));
    // ele.closest('li').remove()

    // Swal.fire({
    //     title : `The blog with Id no ${Remove_Id} is removed successfully`,
    //     icon : 'success',
    //     timer : 3000
    // })
 //}
////////////////////////////////////////////////////////////////

//Edit Update//////////////////////

function onEdit(ele){
    let Edit_Id = ele.closest('li').id;
    localStorage.setItem('Edit_Id', Edit_Id) //saving id for update
    let Edit_Obj = todosArr.find(t => t.todoId === Edit_Id) //we are using find because it returns object & find methods stops once id match and object get // filter can be used but it iterates whole array
    todoItemControl.value = Edit_Obj.todoItem;
    iscompletedControl.value = Edit_Obj.isCompleted ? 'yes' : 'no';
    addTodoBtn.classList.add('d-none')
    updateTodoBtn.classList.remove('d-none')
    addTaskTitle.innerText = 'Edit Item'
}

function onTodoUpdate(){
    //updated id from local storage saved on edited obj
    let Updated_Id = localStorage.getItem('Edit_Id')
    //updated object from form control {todoItem, iscomp, todoId}

    let Updated_Obj = {
        todoItem :  todoItemControl.value,
        isCompleted : iscompletedControl.value == "yes" ? true : false,
        todoId  : Updated_Id
    }
console.log(Updated_Obj)

let getIndex = todosArr.findIndex(t =>{
    return t.todoId === Updated_Id
})

todosArr[getIndex] = Updated_Obj;
localStorage.setItem('todosArr', JSON.stringify(todosArr))
todoForm.reset();
updateTodoBtn.classList.add('d-none');
addTodoBtn.classList.remove('d-none');
addTaskTitle.innerText = 'Add a Task';

let li = document.getElementById(Updated_Id)
li.className = 'list-group-item d-flex justify-content-between';
li.firstElementChild.innerHTML = `
            ${Updated_Obj.todoItem}
                        `

                  Swal.fire({
                    title : `The todo Item with id ${Updated_Id} is updated`,
                    icon : 'success',
                    timer : 3000
                  })      
                    }


todoForm.addEventListener('submit', onTodoAdd)
updateTodoBtn.addEventListener('click', onTodoUpdate)
