import type {GiphyRandomResponse} from '../data/giphy-response'

const API_KEY = 'LPxHmAsKEi2QgvI1KwPkOkAI6qQsrBM4';


const createImageInsideDOM = (url: string) => {
  const imgElement = document.createElement('img');
  imgElement.src = url;
  
  document.body.append(imgElement);
}
  
  
const myRequest = fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}
`); 

myRequest
  .then((response) => response.json())
  .then(({ data }: GiphyRandomResponse) => {
    const imageUrl = data.images.original.url;
    createImageInsideDOM(imageUrl);
  })
  .catch((err) => {
  console.error(err)
});