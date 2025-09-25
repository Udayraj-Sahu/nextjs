import React from "react";
import Button from "./product";

async function productList() {
	const response = await fetch("https://dummyjson.com/products");
	const data = await response.json();
	return data.products;
}
async function Product() {
	let products = await productList();
	console.log(products);
	return (
		<div>
			<h1>Product List</h1>
			<ul>
				{products.map((p) => (
					<li key={p.id}>
						{p.title}
						<Button price={p.price} />
					</li>
				))}
			</ul>
		</div>
	);
}

export default Product;
