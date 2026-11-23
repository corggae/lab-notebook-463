const pokemonColors = {
  normal: '#A8A77A',
  fire: '#EE8130',
  water: '#6390F0',
  electric: '#F7D02C',
  grass: '#7AC74C',
  ice: '#96D9D6',
  fighting: '#d16b67',
  poison: '#ea7ce8',
  ground: '#E2BF65',
  flying: '#A98FF3',
  psychic: '#F95587',
  bug: '#A6B91A',
  rock: '#B6A136',
  ghost: '#907bac',
  dragon: '#af9be2',
  dark: '#a79285',
  steel: '#B7B7CE',
  fairy: '#D685AD',
};

// Add your code here

const createNewElement = function(data) {

  const {name : pokemonName, types} = data;
  const {front_default : pokemonImage} = data.sprites.other['official-artwork'];
  const pokemonTypesArr = types.map((poke_item) => poke_item.type.name);

  const card = document.createElement('div');
  const h2 = document.createElement('h2');
  const img = document.createElement('img');
  const typesDiv = document.createElement('div')

  card.append(h2, img, typesDiv);

  h2.textContent = pokemonName;
  img.src = pokemonImage;
  img.alt = pokemonName;
  img.width = '240';
  img.height = '240';

  card.setAttribute('class', 'pokemonCard');

  card.append(h2, img);

  pokemonTypesArr.map(item => {
    const span = document.createElement('span');
    span.textContent = item;
    span.style.backgroundColor = pokemonColors[item];
    span.setAttribute('class', 'pokemonType');
    typesDiv.append(span);
  })

  card.append(typesDiv);

  return card;
}

// const fetchPoke = async function() {
//   const url = "https://pokeapi.co/api/v2/pokemon/bulbasaur";

//   const pokelist = document.querySelector('.poke-list');

//   try {
//     const response = await fetch(url);
//     const bodyData = await response.json();

//     console.log(bodyData);

//     const elem=createNewElement(bodyData);
//     pokelist.append(elem);
//   }
//   catch (error) {
//     console.error('Error fetch failed', error);
//     const errorElement = document.createElement('p');
//     errorElement.textContent = "Error fetch failed";
//     errorElement.setAttribute('class', 'errMessage')
//     pokelist.append(errorElement);
//   }
//   finally {
//     console.log('executes either way')
//     const loading = document.querySelector('.loading-container');
//     loading.setAttribute('class', 'display-none');
//   }
// };

// fetchPoke();

const fetchAllPoke = async function() {
  const url = "https://pokeapi.co/api/v2/pokemon?limit=25&offset=0";

  const pokeList = document.querySelector('.poke-list');

  try {
    const response = await fetch(url);
    const data = await response.json();

    const pokemonList = data.results;

    console.log(data.results);

    const promises = pokemonList.map((pokemon) => {
      return fetch(pokemon.url)
        .then((res) => res.json())
        .catch((error) => console.error('an error occurred'));
    })


    const pokemonData = await Promise.all(promises);

    pokemonData.forEach(pokemon => {
      const elem=createNewElement(pokemon);
      pokeList.append(elem);
    })

  }
  catch (error) {
    console.error('Error fetch failed', error);
    const errorElement = document.createElement('p');
    errorElement.textContent = "Error fetch failed";
    errorElement.setAttribute('class', 'errMessage')
    pokeList.append(errorElement);
  }
  finally {
    console.log('executes either way')
    const loading = document.querySelector('.loading-container');
    loading.setAttribute('class', 'display-none');
  }
};

$(document).ready(function() {
  fetchAllPoke();

  $('#searchInput').on('input', function() {
    const searchTerm = $(this).val().toLowerCase().trim();
    let matchCount = 0;

    $('.pokemonCard').each(function() {
      const pokemonName = $(this).find('h2').text().toLowerCase();

      if (pokemonName.includes(searchTerm)) {
        $(this).show();
        matchCount++;
      } else {
        $(this).hide();
      }
    });

    if (matchCount === 0 && $('.pokemonCard').length > 0) {
      $('#noResults').show();
    } else {
      $('#noResults').hide();
    }
  });
});