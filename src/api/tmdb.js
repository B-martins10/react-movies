import axios from "axios";

const API_KEY = 'b19989adf72d1d64ce630d0ce814d56a';
const BASE_URL = 'https://api.themoviedb.org/3';

export function baseImageURL(){
    return 'https://image.tmdb.org/t/p/original/';
}

export async function getDados(categoria,pageNumber,order){
let tipoCategoria = categoria == 'filmes' ? 'movie' : 'tv';

const response =  await axios.get(`${BASE_URL}/${tipoCategoria}/${order}`,{

    params : {
        api_key : API_KEY,
        language : 'pt-br',
        page : pageNumber

    }
})

//console.log(response.data.results);
return response.data.results;

}

export async function getDataId(categoria,id){
let tipoCategoria = categoria == 'filmes' ? 'movie' : 'tv';

const response =  await axios.get(`${BASE_URL}/${tipoCategoria}/${id}`,{

    params : {
        api_key : API_KEY,
        language : 'pt-br',
        

    }
});
return response.data;
}


