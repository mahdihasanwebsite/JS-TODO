let main = document.querySelector('main')
let lekh = document.querySelector('.lekha')
let btn = document.querySelector('.btn')
let btn2 = document.querySelector('.btn2')
let listy = document.querySelector('.list')


let addlist = [];
let editIndex;

btn.addEventListener('click' , function(){
    addlist.push(lekh.value);
    all()
    
})



function all(){
    lekh.value = ''
   listy.innerHTML = '';
    for(let i = 0; i < addlist.length; i++){
    listy.innerHTML += `<li>${addlist[i]}   <button class="delettt" >Delet</button>   <button class="edit" >Edit</button>    </li>`;

    let delettt = document.querySelectorAll('.delettt');
    
    let dddd = Array.from(delettt);

    let edit = document.querySelectorAll('.edit')
    let aaaa = Array.from(edit);

    dddd.map((item,index)=>{     
    item.addEventListener('click', function(){
    addlist.splice(index ,1)
    
    all()
    })
    })

    aaaa.map((item,index)=>{     
    item.addEventListener('click', function(){
    editIndex = index ;
    lekh.value = addlist[index];
    btn2.style.display = "inline-block";
    btn.style.display =  "none"
    // console.log('edit hoye jaw' + index);
    
    })
    })
 
}
}


btn2.addEventListener('click', function(){
    addlist[editIndex] = lekh.value;
    btn2.style.display = "none";
    btn.style.display =  "inline-block"
     all()
    
})