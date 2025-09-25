import Link from "next/link";
import React from "react";

function page({ params }) {
	let a = params.user;
	return (
		<>
			User : {params.user}
			<br />
			<Link href={`${a}/hobbies`}>Here</Link>
		</>
	);
}

export default page;
