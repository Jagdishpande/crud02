const todoForm = document.getElementById('todoForm')
const todoItemControl = document.getElementById('todoItemControl')
const todosContainer = document.getElementById('todosContainer')
const iscompletedControl = document.getElementById('iscompletedControl')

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
todoForm.addEventListener('submit', onTodoAdd)

