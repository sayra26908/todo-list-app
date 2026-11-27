let taskForm = document.querySelector("#taskForm");
let taskInput = document.querySelector("#taskInput");
let addBtn = document.querySelector("#addBtn");
let taskCount = document.querySelector("#taskCount");
let taskList = document.querySelector("#taskList");
let emptyMsg = document.querySelector("#emptyMsg");
let resetBtn = document.querySelector("#resetBtn");
let msg = document.querySelector("#msg");

function addTask(e) {
   e.preventDefault();
   //  console.log(taskInput.value); //
   if (taskInput.value.trim() == "") {
      msg.innerText = "Please enter a task.";
      return 1;
   }

   msg.innerText = "";
   let li = document.createElement("li");
   // console.log(li);//
   li.classList.add("task-item");
   let text = document.createTextNode(taskInput.value);
   let span = document.createElement("span");
   span.classList.add("task-text");
   span.appendChild(text);
   li.appendChild(span);


   // li.appendChild(text); //
   //console.log(li);//

   let editBtn = document.createElement("button");
   editBtn.innerText = "Edit";
   editBtn.classList.add("edit-btn");
   li.appendChild(editBtn);
   let editInput = document.createElement("input");
   editInput.classList.add("edit-input");
   editBtn.addEventListener("click", function () {
      // console.log("click edit"); //
      //  let newText = prompt("Edit your task", span.innerText); //
      // console.log(newText); //
      //  span.innerText = newText; //


      if (editBtn.innerText == "Edit") {
         editInput.value = span.innerText;
         span.replaceWith(editInput);
         editBtn.innerText = "Save";


      } else {
         // console.log("Save click"); //
         if (editInput.value.trim() == "") {
            msg.innerText = "Please enter a task.";
            return 1;
         }

         msg.innerText = "";
         span.innerText = editInput.value;
         editInput.replaceWith(span);
         editBtn.innerText = "Edit";
      }

   });


   let delBtn = document.createElement("button");
   //   console.log(delBtn);//
   delBtn.innerText = "Delete";
   delBtn.classList.add("delete-btn");
   li.appendChild(delBtn);
   delBtn.addEventListener("click", function () {
      // console.log("Click delete"); //
      li.remove();
      msg.innerText = "";

      taskCount.innerText = taskList.children.length;
      if (taskList.children.length == 0) {
         emptyMsg.style.display = "block";
      }

   });


   taskList.appendChild(li);
   taskInput.value = '';
   taskCount.innerText = taskList.children.length;
   emptyMsg.style.display = "none";

}


taskForm.addEventListener("submit", addTask);

function resetAll() {
   // console.log("reset all"); //
   taskList.innerHTML = "";
   msg.innerText = "";
   taskCount.innerText = taskList.children.length;
   emptyMsg.style.display = "block";

}


resetBtn.addEventListener("click", resetAll);