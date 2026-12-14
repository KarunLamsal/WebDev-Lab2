let reply = document.getElementById("Age_check");

document.getElementById("Form_submit").addEventListener("click", function (event) {
	event.preventDefault();

	const age_value = Number(document.getElementById("Age").value);

	if (age_value < 0) {
		reply.hidden = false;
		reply.style.display = "inline";
		reply.textContent = "Age cannot be negative";
	} else {
		reply.hidden = true;
		reply.textContent = "";
	}
});
