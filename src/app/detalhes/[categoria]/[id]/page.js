"use client"

import { baseImageURL, getDataId } from "@/api/tmdb";
import { dateItem, getImage, voteItem } from "@/utils/utils";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function PageDetalhes() {

    const params = useParams();
    const [items, setItems] = useState([]);
    const imageBaseURL = baseImageURL();
    const itemVote = voteItem(items);


    useEffect(() => {
        async function loadData() {
            const dados = await getDataId(params.categoria, params.id);
            setItems(dados);

        }

        loadData();

    }, [])
    return (
        <>
            <div className="h-[500px] w-full">
                <Image className="object-cover w-full h-[500px] object-center "
                    src={`${imageBaseURL}/${items.backdrop_path}`}
                    width={1440}
                    height={500}
                    alt={`Poster: ${items.title || items.name}`}
                    loading="lazy"
                />
            </div>

            <div className=" bg-brand-dark/60 backdrop-blur-md max-w-[850px] min-h-[500px] mx-auto 
             relative lg:top-[-200px] flex items-center justify-between p-7 mb-12 lg:mb-0-transparent bg:transparent lg:bg-brand-dark/60 backdrop-blur-md">
                <Image className="hidden object-cover w-[300] h-[450px]  "
                    src={getImage(imageBaseURL, items.poster_path)}
                    width={270}
                    height={300}
                    alt={`Poster: ${items.title || items.name}`}
                />

                <div className="lg:max-w-[460px] text-white ">
                    <h1 className="text-4xl font-bold">{items.title || items.name}</h1>
                    <ul className="list-disc list-inside my-3">

                        <li>ano: {dateItem(items)}</li>
                        <li>avaliação: {itemVote}</li>
                    </ul>
                    <p>{items.overview}</p>
                    <Link href={`/${params.categoria}`} className="bg-brand-light px-6 py-1 text-brand-dark mt-3cursor-pointer hover:bg-brand rounded-2xl">Voltar</Link>
                </div>

            </div>
        </>
    )
}