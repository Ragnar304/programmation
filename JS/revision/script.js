const btnCard = document.getElementById('add');
const parent = document.getElementById("cards");
const input = document.getElementById("name");
const preview = document.getElementById("preview");
const btnMenu = document.getElementById("btnMenu");
const options = document.getElementById("options");

btnCard.addEventListener('click' , () => {
        if (input.value.trim() !== "") {
                const div = document.createElement('div');
                div.classList.add('card')
                div.textContent = ` ${input.value}`;
                parent.appendChild(div)
                input.focus()
        } else {
                alert("N'oublie pas de remplir le nom!")
                return;
        } 
        input.value = ""
        div.addEventListener('click' , () => {
                div.remove();
        })
})

input.addEventListener('input' , (e) => {
        preview.textContent = e.target.value;
})

btnMenu.addEventListener('click' , (e)  => {
        options.classList.toggle('active');
})

document.addEventListener('click' , (e) => {
        if (!options.contains(e.target) && e.target !== btnMenu) {
                options.classList.remove('active')
        }
})