'use client';
import { getDados } from "@/api/tmdb"
import { useEffect, useState } from "react";
import { Card } from "./Card";
import { BarLoader } from "react-spinners";

export function List({ categoria }) {


    const [items, setItems] = useState([]);
    //console.log(items)
    const [page, setPage] = useState(1);
    const [order, setOrder] = useState('popular');

    const [loading, setLoading] = useState(true);
    useEffect(() => {
        async function loadData() {
            const dados = await getDados(categoria, page, order);
            //console.log(dados);
            setItems(dados);
            setLoading(false);
        }


        loadData();

    }, [page, order, loading])

    if (loading) {
        return(
        <BarLoader
            color="#00b4eb"
            height={5}
            width={'100%'}
        />
        )
    }


    return (
        <div className="max-w-container-list mx-auto">

            <div className="flex justify-between my-4">


                <div>
                    <select
                        onChange={(e) => setOrder(e.target.value)}
                        value={order}
                        className="text-brand-light border px-2">
                        <option value='popular'>Populares</option>
                        <option value='top_rated'>Melhores</option>



                        {
                            categoria == 'filmes' ?

                                <>
                                    <option value='now_playing'>em cartaz</option>
                                    <option value='upcoming'>em breve</option>
                                </>

                                :
                                <>
                                    <option value='on_the_air'>no ar</option>
                                    <option value='airing_today'>lançamentos</option>
                                </>

                        }

                    </select>
                </div>

                <div>
                    <button
                        disabled={page == 1}
                        onClick={() => setPage(page - 1)}
                        className=" disabled:opacity-20 border border-brand-light px-3 text-white cursor-pointer">&#8592;
                    </button>

                    <span className="text-white">{page}</span>

                    <button
                        onClick={() => setPage(page + 1)}
                        className="border border-brand-light px-3 text-white cursor-pointer">&#8594;

                    </button>

                </div>

            </div>
            <div className="flex gap-5 flex-wrap justify-center">

                {
                    items.map(item => (
                        <Card item={item} key={item.id} categoria={categoria} />
                    ))
                }

            </div>

        </div>

    )
}