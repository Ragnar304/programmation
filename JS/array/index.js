const users = [
  { id: 1, name: "Jean" },
  { id: 1, name: "Jean" },
  { id: 2, name: "Paul" }
];
const map = new Map();

users.forEach(user => {
  map.set(user.id, user); 
});

const result = [...map.values()];

console.log(result);