const select = document.getElementById("select");
const tamil = document.getElementById("tamil");
const english = document.getElementById("english");
const hindi = document.getElementById("hindi");
const malayalam = document.getElementById("malayalam");
const telugu = document.getElementById("telugu");
const para = document.getElementById("result");

select.addEventListener("change",() => {

if(select.value === "tamil"){
    result.innerText = "வணக்கம்";

}else if(select.value === "english"){
    result.innerText = "Hello Dude";

 } else if(select.value === "hindi"){
            result.innerText = "नमस्ते";

       }else if(select.value === "malayalam"){
        result.innerText = "ഹലോ";
       
    }else if(select.value === "telugu"){
        result.innerText = "నమస్కారం";
    
    }
});