import { useLoaderData } from "react-router";
import { useState } from "react";


export async function loader() {
    const data = await fetch("https://fakestoreapi.com/products/1").then((res) => res.json());
    return data
}


export default function Product() {
    const sizes = ["XS", "S", "M", "L", "XL"];
    const colors = [
        { color: "Rose", hex: "#FF1D8D" },
        { color: "Brown", hex: "#a4917a" },
        { color: "Black", hex: "#000000" }
    ]
    const accordion = ["SIZE & FIT", "HIGHLIGHTS", "DESCRIPTION"]

    const [size, setSize] = useState<string>();
    const [color, setColor] = useState<string>("Rose");
    const product = useLoaderData();
    return (
        <main className="flex justify-center items-center py-4 px-32">

            <div className="max-w-7xl min-w-sm grid gap-4 lg:grid-cols-[2fr_1fr]">
                {/* Product Image */}
                {/* hidden on mobile */}
                <div className="select-none hidden lg:grid grid-cols-2 gap-1 relative">
                    <span className="absolute right-4 top-1 w-6 h-6 bg-white flex justify-center items-center cursor-pointer">♡</span>
                    {
                        [...Array(4)].map((h, i) => (
                            <img key={i} className="aspect-square object-cover" alt={product.title} src={product.image} />
                        ))
                    }
                </div>

                {/* hidden until mobile */}
                <div className="select-none relative block lg:hidden">
                    <span className="absolute right-4 top-1 w-6 h-6 bg-white flex justify-center items-center cursor-pointer">♡</span>
                    {
                        [...Array(1)].map((h, i) => (
                            <img key={i} className="aspect-square object-cover" alt={product.title} src={product.image} />
                        ))
                    }
                </div>

                {/* Side Content */}
                <div className="flex flex-col">
                    {/* tags */}
                    <div className="flex gap-2 text-xs select-none mb-2">
                        <span className="border-2 px-2 py-1">BEST SELLER</span>
                        <span className="border-2 px-2 py-1">NEW COLOR</span>
                    </div>

                    {/* title */}
                    <h1 className="font-bold mb-3">{product.title}</h1>

                    {/* price */}
                    <p className="flex items-center">
                        <span className="font-bold ">${product.price}</span>
                        <span className="w-2 h-2 ml-2 bg-green-700"></span>
                        <span className="text-xs ml-1 text-gray-600 select-none">In Stock</span>
                    </p>

                    {/* plan */}
                    <p className="text-gray-500 text-xs mb-2">
                        Or 4 <span className="font-bold">interest free</span> payments of ${Math.round(product.price / 4 * 100) / 100}
                    </p>

                    {/* colors */}
                    <div className="mb-2">
                        <p className="text-xs mb-1"><span className="font-bold text-sm">Color</span>: {color}</p>
                        <div className="flex gap-2">
                            {colors.map((h, i) => (
                                <button
                                    key={i}
                                    onClick={() => setColor((h.color))}
                                    style={{ background: h.hex }}
                                    className={`w-8 h-8 rounded-full rounded-full cursor-pointer outline-offset-2 ${color === h.color ? "outline-2" : ""}`}
                                >
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* sizes */}
                    <div className="flex flex-col mb-2.5 select-none">
                        <div className="flex justify-between text-sm font-bold mb-1">
                            <span>SIZE</span>
                            <span className="underline cursor-pointer">SIZE GUIDE</span>
                        </div>

                        <div className="flex ">
                            {
                                sizes.map((h, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setSize(h)}
                                        style={{ background: size === h ? "black" : "", color: size === h ? "white" : "" }}
                                        className={`grow border border-black cursor-pointer`}
                                    >
                                        {h}
                                    </button>
                                ))
                            }
                        </div>
                    </div>
                    {/* add to bag */}
                    <button className="select-none mb-1 bg-black text-white py-2 text-sm flex justify-center items-center cursor-pointer">
                        ADD 1 ITEM TO BAG
                    </button>

                    {/* collapsibles */}
                    {accordion.map((h, i) => (
                        <details key={i} className="select-none py-4 [&:not(:last-child)]:border-b border-gray-300">
                            <summary className="cursor-pointer list-none flex justify-between">
                                <span>{h}</span>
                                <span className="select-none">˅</span>
                            </summary>
                            <p className="text-sm text-gray-600 mt-2">
                                Lorem ipsum dolor sit amet.
                            </p>
                        </details>
                    ))}
                </div>
            </div>

        </main>
    )
}