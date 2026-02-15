const _name = document.getElementById("name")
const ins = document.getElementById("ins")
const start = document.getElementById("start")
const end = document.getElementById("end")
const id = document.getElementById("id")
const BTN_Add_Course = document.getElementById("add_Course")

BTN_Add_Course.addEventListener("click",async(e)=>{
    e.preventDefault()
    if(_name.value.trim()===""|| _name.value.trim().length<3){
        alert("course name is too short")
    }else if(ins.value.trim()===""|| ins.value.trim().length<3){
        alert("instructor name is too short")
    }else if(start.value.trim()===""){
        alert("start date  must be fill")
    }else if(end.value.trim()===""){
        alert("end date must be fill")
    }else{
    const res = await fetch("http://localhost:3000/courses",{
        method:"post",
        headers:{ 'Content-Type': 'application/json' },
        body:JSON.stringify({
            id: id.value,
            name:_name.value,
            instracdor:ins.value,
            start_date:start.value,
            end_date:end.value
        })
    })
    const data =await res.json()
    console.log(data);
    alert("course is added succesfully")
}

    
})