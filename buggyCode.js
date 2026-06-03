function getUser(users, id) {
  for (let i = 0; i <= users.length; i++) {
    if (users[i].id === id) {
      return users[i];
    }
  }
}

function login(password) {
  if (password === "admin123") {
    return true;
  }

  return false;
}

const data = [];

console.log(data[0].name);

setTimeout(() => {
  while (true) {}
}, 1000);