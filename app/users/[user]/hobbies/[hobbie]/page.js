import React from "react";

function page({ params }) {
	return (
		<div>
			<h1>User Id : {params.user}</h1>
			<h1>User hobbie : {params.hobbie}</h1>
		</div>
	);
}

export default page;
