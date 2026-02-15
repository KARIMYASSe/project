
const table = document.querySelector("#tbody")
const BTN_Add = document.getElementById("add")
const BTN_search = document.getElementById("search")
const _name = document.getElementById("name")
const ins = document.getElementById("ins")
const start = document.getElementById("start")
const end = document.getElementById("end")
const BTN_Add_Course = document.getElementById("add_Course")
const update = document.getElementById("update")
const id = document.getElementById("id")
const BTN_update = document.getElementById("update_Course")
const close = document.querySelector(".close")
const sort = document.getElementById("sort")

window.addEventListener("load",async()=>{
    const res = await fetch("http://localhost:3000/courses")
    const data = await res.json()
    // console.log(data);

    data.forEach((cor)=>{
        table.innerHTML+=`
        <tr class="course_row">
        <td >${cor.name}</td>
        <td>${cor.instracdor}</td>
        <td>${cor.start_date}</td>
        <td>${cor.end_date}</td>
        <td><button type="button" style="background-color: green;" class = "edit" data-id="${cor.id}"> edit</button></td>
        <td><button style="background-color: red;" type ="button" class = "delete" data-id= "${cor.id}"> delete</button></td>
        </tr>
        `
    })
   

    function edit_Course(){

        document.querySelectorAll(".edit").forEach((btn)=>{
         btn.addEventListener("click",async(e)=>{
            e.preventDefault()
            const res = await fetch(`http://localhost:3000/courses/${btn.dataset.id}`)
            const data = await res.json()
            // console.log(data);
            update.style.display = "block";
            id.value = data.id,
            _name.value = data.name
            ins.value = data.instracdor
            start.value = data. start_date
            end.value = data.end_date
            
        })
       })
    }
     edit_Course()




       close.addEventListener("click",(e)=>{
        e.preventDefault()
            update.style.display = "none";
       })

       BTN_update.addEventListener("click",async(e)=>{
        e.preventDefault()
        const res = await fetch(`http://localhost:3000/courses/${id.value}`,{
            method:"put",
            headers:{'content-type':'application/json'},
            body:JSON.stringify({
                id: id.value,
            name:_name.value,
            instracdor:ins.value,
            start_date:start.value,
            end_date:end.value
            })
            
        })
        const data = await res.json()
        console.log(data);
        alert("update succefuly")

        
       })


    
       function Delete_Course(){
          document.querySelectorAll(".delete").forEach((btn)=>{
        btn.addEventListener("click",async(e)=>{
            console.log(e.target.dataset.id);
            const res = await fetch(`http://localhost:3000/courses/${btn.dataset.id}`,{
                method:"delete"
            })
            const data = await res.json()
            alert("the course is Delete successfully")
       })})
       }
       Delete_Course()


    BTN_search.addEventListener("keyup",(e)=>{
       const target = e.target.value.toLowerCase()
       const result = data.filter((input)=>{
       return input.name.toLowerCase().includes(target)
       })

       table.innerHTML=""
       result.forEach((crs)=>{
        table.innerHTML+=`
        <tr class="course_row">
        <td >${crs.name}</td>
        <td>${crs.instracdor}</td>
        <td>${crs.start_date}</td>
        <td>${crs.end_date}</td>
        <td><button type="button" style="background-color: green;" class = "edit" data-id="${crs.id}"> edit</button></td>
        <td><button style="background-color: red;" type ="button" class = "delete" data-id= "${crs.id}"> delete</button></td>
        </tr>
        `  
       }) 
       edit_Course()    
        Delete_Course()
    })
    let sort_click = false
    sort.addEventListener("click",()=>{
        
       if(!sort_click){
        const result =  data.sort((a,b)=>{
            return b.id-a.id
        })
        table.innerHTML = ''
        result.forEach((crs)=>{
            table.innerHTML+=`
            <tr class="course_row">
        <td >${crs.name}</td>
        <td>${crs.instracdor}</td>
        <td>${crs.start_date}</td>
        <td>${crs.end_date}</td>
        <td><button type="button" style="background-color: green;" class = "edit" data-id="${crs.id}"> edit</button></td>
        <td><button style="background-color: red;" type ="button" class = "delete" data-id= "${crs.id}"> delete</button></td>
        </tr>
            `
        })
        edit_Course()    
        Delete_Course()
        sort_click=true
       }else{
        const result =  data.sort((a,b)=>{
            return a.id - b.id
        })
        table.innerHTML = ''
        result.forEach((crs)=>{
            table.innerHTML+=`
            <tr class="course_row">
        <td >${crs.name}</td>
        <td>${crs.instracdor}</td>
        <td>${crs.start_date}</td>
        <td>${crs.end_date}</td>
        <td><button type="button" style="background-color: green;" class = "edit" data-id="${crs.id}"> edit</button></td>
        <td><button style="background-color: red;" type ="button" class = "delete" data-id= "${crs.id}"> delete</button></td>
        </tr>
            `
        })
        edit_Course()    
        Delete_Course()
        sort_click = false
       }
    })
})
