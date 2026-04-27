let users = [];
const inputNom = document.getElementById('name');
const btnAdd = document.getElementById('add');
const cards = document.getElementById('users');
const input = document.getElementById('nameSearch');
const check = document.getElementById('checkbox');
const div = document.getElementById('total');

btnAdd.addEventListener('click' , () => {
    if (inputNom.value.trim() == "") return;
    users.push({
        id: Date.now(),
        name: inputNom.value,
        active: false
    });
    inputNom.value ="";
    inputNom.focus();
    renderUsers();
})

input.addEventListener('input' , (e) => {
    if(e.target.value.trim() == "") {
        renderUsers();
    }
    const filteredUsers = users.filter((user) =>
         user.name.trim().toLowerCase()
                    .includes(e.target.value.trim().toLowerCase())
             );
    renderUsers(filteredUsers);
})

check.addEventListener('click' , (e) => {
    if (e.target.checked) {
        const filtered = users.filter(u => u.active);
        renderUsers(filtered);
    } else {
        renderUsers();
    }
} )
function renderUsers(lists = users) {
    cards.innerHTML = "";
    let statut = "";
    if (lists.length < 1) return;
    lists.forEach((user) => {
        const card = document.createElement('div');
        card.classList.add('card');
        const btnActive = document.createElement('button');
        btnActive.classList.add('active');
        statut = user.active ? "Desactiver" : "Activer";
        btnActive.textContent = statut;
        const btnSupprimer = document.createElement('button');
        btnSupprimer.classList.add('supprimer');
        btnSupprimer.textContent = "Supprimer";
        card.textContent = user.name;
        if (user.active) {
            btnActive.style.backgroundColor = "green";
            card.style.backgroundColor = " white"
            card.style.border= "1px solid #ccc"
        }
        card.appendChild(btnActive);
        card.appendChild(btnSupprimer);
        cards.appendChild(card);
        btnSupprimer.addEventListener('click' , () => {
            const index = lists.findIndex((u) => u.id === user.id);
            lists.splice(index , 1);
            renderUsers();
        });

        btnActive.addEventListener('click' , () => {
            const utilisateur = lists.find((u) => u.id === user.id);
            utilisateur.active = !utilisateur.active;
            renderUsers();
        });

        const actifs = lists.reduce((acc , curr) => {
            acc.total++;
            if(curr.active) acc.active++;
            return acc;
        }, {total :0 , active: 0});
        div.innerHTML = `<b>Total:</b> ${actifs.total} / <b>Actifs: ${actifs.active}</b>`;
    });

}

