import Link from "next/link";
import React from "react";

function page({ params }) {
	let a = params.user;
	return (
		<div>
			Your Hobbies
			<ul>
				<Link href={`../${a}/hobbies/read`}>Read</Link>
				<br />
				<Link href={`../${a}/hobbies/boxing`}>bocing</Link>
				<br />
				<Link href={`../${a}/hobbies/clesthetics`}>Clesthetics</Link>
				<br />
				<Link href={`../${a}/hobbies/Martial`}>Martial Arts</Link>
				<br />

				<br />
			</ul>
		</div>
	);
}

export default page;
