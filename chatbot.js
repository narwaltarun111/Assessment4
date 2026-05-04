
const input = document.getElementById('chat-input');
const body = document.getElementById('chat-body');

input.addEventListener('keypress', function(e){
 if(e.key === 'Enter'){
   const user = input.value;
   addMsg("You: " + user);
   let reply = "Try our Butter Chicken or ask about reservations!";
   if(user.toLowerCase().includes("menu")) reply="We offer starters, mains, desserts!";
   if(user.toLowerCase().includes("book")) reply="Go to reservation page to book.";
   addMsg("Ember: " + reply);
   input.value="";
 }
});

function addMsg(msg){
 const div=document.createElement('div');
 div.textContent=msg;
 body.appendChild(div);
 body.scrollTop=body.scrollHeight;
}
