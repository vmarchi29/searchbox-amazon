const search = () => {
const searchbox = document.querySelector(".searchbox").value.toUpperCase();
const products = document.querySelectorAll(".product");
for(let i=0;i<products.length;i++){
    let match = products[i].getElementsByClassName("name")[0];
     if(match){
            let textvalue=match.textContent || match.innerHTML;
            if(textvalue.toUpperCase().indexOf(searchbox)>-1){
                products[i].style.display="";
            }
            else{
                products[i].style.display="none";
            }
        }
}
} 
const toggleMode = () => {
    document.body.classList.toggle("dark");
    const btn = document.getElementById("btn");
    if(document.body.classList.contains("dark")){
        btn.textContent = "Light";
    } else {
        btn.textContent = "Dark";
    }
}






