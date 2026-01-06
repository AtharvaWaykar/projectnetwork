document.querySelectorAll(".pipe").forEach(button =>  {
  button.onclick = function()  {
    alert("Pressed " + this.id)
  }
});
