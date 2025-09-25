"use client";
import React, { useEffect, useState } from "react";

function Product() {
	const [product, setProducts] = useState([]);
	useEffect(() => {
		const fetchProducts = async () => {
			try {
				const response = await fetch(
					"https://fakestoreapi.com/products"
				);
				const data = await response.json();
				setProducts(data); // ✅ fakestoreapi gives an array
			} catch (error) {
				console.error("Error fetching products:", error);
			}
		};

		fetchProducts();
	}, []);
	return (
		<div>
			<h1>Product List</h1>
			<ul>
				{product.map((p, i) => (
					<li key={i}>{p.title}</li>
				))}
			</ul>
		</div>
	);
}

export default Product;
