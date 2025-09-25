"use client";
import { useState } from "react";

function State() {
	const [click, setClick] = useState(0);
	return (
		<div>
            <h1>{click}</h1>
			<button
				onClick={() => {
					setClick(click + 1);
				}}>
				+
			</button>
		</div>
	);
}

export default State;
