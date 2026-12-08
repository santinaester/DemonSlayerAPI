const container = document.getElementById("container")

fetch("https://www.demonslayer-api.com/api/v1/characters?limit=100")
  .then((res) => res.json())
  .then((data) => {
    console.log(data)

    const lista = data.content || data

    lista.forEach((character) => {
      container.innerHTML += `
        <div class="box">
          <img src="${character.img}" alt="${character.name}">
          <p>${character.name}</p>
          <p>Raça: ${character.race || "Não informada"}</p>
          <p>Afiliação: ${character.affiliation?.name || character.affiliation || "Não informada"}</p>
        </div>
      `
    })
  })
  .catch((err) => console.error("Erro ao carregar personagens:", err))