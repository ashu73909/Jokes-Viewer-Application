const button =document.getElementById("btn");
const jokeCont=document.getElementById("joke-cont");

button.addEventListener("click",async ()=>{
    try{
        const response =await fetch ('https://api.freeapi.app/api/v1/public/randomjokes',{
            method:'GET'
        });
        const recvData=await response.json();
        const data=recvData.data.data;
        if(!response.ok){
            throw new Error(`HTTPS response not found !!${response.status}`);
        }
        const randomJokes=data[Math.floor(Math.random() * data.length)];//this gets random index of an data array , and on data[index]== their are objects
        jokeCont.innerHTML="";
        jokeCont.textContent=randomJokes.content;//data[1].content;
    }
    catch(e){
        console.error(e);
        jokeCont.innerHTML=`
        <p style="color: #475569;font-style: italic;">failed to load jokes 😂</p>
        `;
    }
});