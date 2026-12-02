const loader = document.querySelector(".loader");
const preCont =  document.querySelector(".pre-cont");

window.addEventListener("load", ()=>{
    // loader.style.width = '100%';

    setTimeout( ()=> {
        preCont.style.display = "none";
        document.body.classList.remove("loading");
    },3000);
});

const contBox = document.querySelector(".cont-box");

contBox.addEventListener("mousemove", (e) => {

  const rect = contBox.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  contBox.style.setProperty("--mouse-x", `${x}px`);
  contBox.style.setProperty("--mouse-y", `${y}px`);

});

contBox.addEventListener("mouseleave", () => {

  contBox.style.setProperty("--mouse-x", "50%");
  contBox.style.setProperty("--mouse-y", "50%");

});