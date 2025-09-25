"use client";
import React from "react";

function Button({ price }) {
	return (
		<div>
			<button
				className="text-black"
				onClick={() => {
					console.log(price);
				}}>
				click
			</button>
		</div>
	);
}

export default Button;
