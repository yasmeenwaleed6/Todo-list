 const inputTask=document.getElementById("input_task");
 const list=document.getElementById("task-list");
 const btn=document.querySelector(".btn");
 function addTask(){
    let task=inputTask.value;
    if(!task){
        alert("please enter value");}
       
    else{
        let li=document.createElement("li");
        let span=document.createElement("span");
        li.innerHTML=task;
        list.appendChild(li);
        span.innerHTML="&times;";
        li.appendChild(span);

     }
     inputTask.value="";
    }
    btn.addEventListener('click', addTask)
 list.addEventListener('click', (e)=>{
    console.log(e.target)
if(e.target.tagName === "LI")
{
    e.target.classList.toggle("checked");
}else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
   
}
 })
 inputTask.addEventListener("keypress",(e)=>{
if(e.key==="Enter")
    {
        btn.click();
    }
 })
 let clear=document.getElementById("clear");
 clear.addEventListener("click",()=>{
list.innerHTML="";
 }

 )

