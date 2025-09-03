import { uid } from "./generale.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

export let tasks = JSON.parse(localStorage.getItem('tasks')) ||[];
 
export  function saveToStorage(){
    localStorage.setItem('tasks',JSON.stringify(tasks))
 }

document.querySelector('.js-add-btn')
 .addEventListener('click', ()=>{
   
    const text = document.querySelector('.task-text').value;
    if(!text){
      return document.querySelector('.js-warning').innerHTML = 'Please write your task information first !!! ';
    } else{
        document.querySelector('.js-warning').innerHTML = '';
    }
    const range = document.querySelector('.task-range').value || 3;
    const today = dayjs().format('YYYY-MM-DD');
    const date = document.querySelector('.task-date').value || today;

   tasks.unshift({
        id :uid(),
        text,
        range,
        date,
        addingDate: dayjs().format('YYYY-MM-DD HH:mm:ss')
    });
   saveToStorage() 
   renderTasks()
 });


function renderTasks(){
    let html ='';
    if(tasks.length === 0){
       html += '<div class="empty-section" >Add your first task to start with !!!</div>';
       return  document.querySelector('section').innerHTML = html;
    }

    tasks.forEach(task => {
        html +=`
            <div class="task  js-task-${task.id}">
                <p class="text">${task.text}</p>
                <input type="text" class="text-edit" placeholder="Your new task">
                <div>
                <img class="image" src="images/${task.range}.png">
                <select class=" range-edit" name="priority" id="PR">
                    <option value="1" ${task.range === '1' ?'selected':''}>Critical</option>
                    <option value="2" ${task.range === '2' ?'selected':''} >High Priority</option>
                    <option value="3" ${task.range === '3' ?'selected':''}>Moderate</option>
                    <option value="4" ${task.range === '4' ?'selected':''}>Low Priority</option>
                </select>
                <p class="date">${task.date}</p>
                <input class="date-edit" type="date">
                </div>
                <div class="btn-more-container js-display">
                    <button class="btn-more">
                        <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48ZyBmaWxsPSJub25lIj48cGF0aCBkPSJtMTIuNTkzIDIzLjI1OGwtLjAxMS4wMDJsLS4wNzEuMDM1bC0uMDIuMDA0bC0uMDE0LS4wMDRsLS4wNzEtLjAzNXEtLjAxNi0uMDA1LS4wMjQuMDA1bC0uMDA0LjAxbC0uMDE3LjQyOGwuMDA1LjAybC4wMS4wMTNsLjEwNC4wNzRsLjAxNS4wMDRsLjAxMi0uMDA0bC4xMDQtLjA3NGwuMDEyLS4wMTZsLjAwNC0uMDE3bC0uMDE3LS40MjdxLS4wMDQtLjAxNi0uMDE3LS4wMThtLjI2NS0uMTEzbC0uMDEzLjAwMmwtLjE4NS4wOTNsLS4wMS4wMWwtLjAwMy4wMTFsLjAxOC40M2wuMDA1LjAxMmwuMDA4LjAwN2wuMjAxLjA5M3EuMDE5LjAwNS4wMjktLjAwOGwuMDA0LS4wMTRsLS4wMzQtLjYxNHEtLjAwNS0uMDE4LS4wMi0uMDIybS0uNzE1LjAwMmEuMDIuMDIgMCAwIDAtLjAyNy4wMDZsLS4wMDYuMDE0bC0uMDM0LjYxNHEuMDAxLjAxOC4wMTcuMDI0bC4wMTUtLjAwMmwuMjAxLS4wOTNsLjAxLS4wMDhsLjAwNC0uMDExbC4wMTctLjQzbC0uMDAzLS4wMTJsLS4wMS0uMDF6Ii8+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTEyIDE3YTIgMiAwIDEgMSAwIDRhMiAyIDAgMCAxIDAtNG0wLTdhMiAyIDAgMSAxIDAgNGEyIDIgMCAwIDEgMC00bTAtN2EyIDIgMCAxIDEgMCA0YTIgMiAwIDAgMSAwLTQiLz48L2c+PC9zdmc+">
                    </button>
                    <div class="remove-edit">
                        <button class="remove"
                        data-task-id="${task.id}">Remove</button>
                        <button class="edit"
                        data-task-id="${task.id}">Edit</button>
                        <button class="save"
                        data-task-id="${task.id}">Save</button>
                    </div>
                </div>
            </div>
        `
    });

  document.querySelector('section').innerHTML = html;

  document.querySelectorAll('.btn-more')
   .forEach((btn)=>{
    btn.addEventListener('click' , (e)=>{   
      // e.target is the button you clicked
      // closest('.btn-more-container') finds the menu container for THIS button
      const menu = e.target.closest('.btn-more-container');
      if (menu) {
        menu.classList.toggle('display-dev'); // Show/hide this menu only
      }
      
    })
   });
  
  document.querySelectorAll(`.remove`)
   .forEach((btn)=>{
    btn.addEventListener('click', ()=>{
     const {taskId} = btn.dataset;
     
     removeTask(taskId);
     renderTasks();
    })
   });


   document.querySelectorAll(`.edit`)
    .forEach((btn)=>{
        btn.addEventListener('click' , ()=>{  
            const {taskId} = btn.dataset;
            document.querySelector(`.js-task-${taskId}`).classList.toggle('task-edit');
        })
   });

   document.querySelectorAll(`.save`)
    .forEach((btn)=>{
        btn.addEventListener('click',()=>{
            const {taskId} = btn.dataset;
            const text = document.querySelector(`.js-task-${taskId} .text-edit`).value;
            const range = document.querySelector(`.js-task-${taskId} .range-edit`).value;
            const date = document.querySelector(`.js-task-${taskId} .date-edit`).value || dayjs().format('YYYY-MM-DD');
            if(!text){
                return document.querySelector('.js-warning').innerHTML = 'Please write your task information first !!! ';
            } else{
                document.querySelector('.js-warning').innerHTML = '';
            }
            
            tasks.forEach((task)=>{
                if(taskId === task.id){
                    task.text = text;
                    task.range = range;
                    task.date = date;
                }
            })
            saveToStorage();
            renderTasks();
            document.querySelector(`.js-task-${taskId}`).classList.remove('task-edit');
        })
    })
}

renderTasks();

const btn = document.querySelector('.js-sort-by')
 
btn.addEventListener('change' , ()=>{
    const sortBy = document.querySelector('.js-sort-by').value;
    
    if(sortBy === 'oldest'){
        tasks.sort((a,b)=>{
            return new Date(a.addingDate) - new Date(b.addingDate);
        });
        renderTasks();     
    }else if(sortBy === 'latest'){
        tasks.sort((a,b)=>{
            return new Date(b.addingDate) - new Date(a.addingDate);
        });
        renderTasks();
    }else if(sortBy === 'more-priority'){
        tasks.sort((a,b)=>{
            return a.range - b.range
        })
        renderTasks()
    } else if (sortBy === 'less-priority'){
        tasks.sort((a,b)=>{
            return b.range - a.range
        })
        renderTasks()
    }

})



function removeTask(taskId){
    let newTasks=[];

    tasks.forEach((task)=>{
        if(taskId !== task.id){
        newTasks.push(task)
        }
    })
    tasks=newTasks;
    saveToStorage();
}


  