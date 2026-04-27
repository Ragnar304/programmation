const btnMenu = document.getElementById("btnMenu");
const options = document.getElementById("options");

btnMenu.addEventListener('click' , () => {
        options.classList.toggle('active')
})

document.addEventListener('click' , (e) => {
        if (!options.contains(e.target) && e.target !== btnMenu) {
                options.classList.remove('active')
        }
})

const users = [];

const add = document.getElementById("add");
const input = document.getElementById("name");
const cards = document.getElementById("cards");

add.addEventListener('click' , (e) => {
        const value = input.value;
        if (value.trim() == "") {
                alert("Remplir le nom d'utilisateur")
                return;
        }
        users.push({
                id: new Date(),
                name: value
        })

        input.value = ""
        input.focus()
        renderUsers()
})

const search = document.getElementById("search");
search.addEventListener('input' , (e) => {
        const filtered = users.filter((user) => 
                user.name.toLowerCase()
                        .includes(e.target.value.toLowerCase())
                );
        renderUsers(filtered)
});

function renderUsers (lists = users) {
        cards.innerHTML = "" 
        if (users.length < 1) return;
        lists.forEach ((user) => {
                const div = document.createElement('div');
                div.classList.add('card');
                div.textContent = user.name;
                const button = document.createElement('button');
                button.classList.add('btnSupprimer');
                button.textContent = "Supprimer";
                div.appendChild(button);
                cards.appendChild(div);
                button.addEventListener('click' , (e) => {
                        alert(`Voulez vous supprimer ${user.name}?`)
                        const index = lists.findIndex((u) => u.id == user.id);
                        users.splice(index , 1);
                        renderUsers();
                })

                div.addEventListener('dblclick' , () => {
                        const newname = prompt("modifier le nom d'utilisateur:" , user.name);
                        if (newname && newname.trim().length > 0 ) {
                                user.name = newname;
                        }
                        renderUsers();
                })
        })
}