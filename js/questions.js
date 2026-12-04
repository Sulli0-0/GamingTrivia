const questions = [
	{
		content: "What is the maximum number of rounds in a standard Counter-Strike 2 competitive match?",
		answers: ["24", "30", "30", "36"],
		correct: 0,
		image: "images/rounds.png"
	},
	{
		content: "Which Counter-Strike game introduced the Phoenix Connexion and The Professionals?",
		answers: ["Counter-Strike 1.6", "Counter-Strike: Source", "Counter-Strike: Global Offensive", "Counter-Strike 2"],
		correct: 2,
		image: "images/factions.jpg"
	},
	{
		content: "In Counter-Strike, what is not a round objective for the Terrorist team?",
		answers: ["Defend hostages", "Plant and protect the bomb", "Destroy all enemies", "Defuse the bomb"],
		correct: 3,
		image: "images/bomb.jpg"
	},
	{
		content: "Which weapon is known for a distinctive role in Counter-Strike?",
		answers: ["AK-47", "M4A1", "AWP", "Desert Eagle"],
		correct: 2,
		image: "images/roles.png"
	},
	{
		content: "What organization is featured in Counter-Strike's bomb defusal missions?",
		answers: ["Task Force 141", "SAS", "The Professionals", "Both attacking teams"],
		correct: 1,
		image: "images/nuke.jpg"
	},
	{
		content: "What does Rainbow Six Siege call its three game phases?",
		answers: ["Setup, fight, and escape", "Preparation, action, and end", "Buy, plant, and defuse", "Scout, defend, and recover"],
		correct: 1,
		image: "images/r6d.jpg"
	},
	{
		content: "Which Rainbow Six Siege operator is equipped with a Breaching Hammer?",
		answers: ["Sledge", "Ash", "Thermite", "Kapkan"],
		correct: 0,
		image: "images/hammer.jpg"
	},
	{
		content: "Which Rainbow Six Siege operator can deploy a telescoping shield?",
		answers: ["Mute", "Tachanka", "Montagne", "Blitz"],
		correct: 2,
		image: "images/shield.jpg"
	},
	{
		content: "What gadget does Rainbow Six Siege defender Smoke use?",
		answers: ["Remote explosives", "Toxic gas canisters", "Shock drones", "Bulletproof cameras"],
		correct: 1,
		image: "images/smoke.jpg"
	},
	{
		content: "Which Rainbow Six Siege operator is a defender?",
		answers: ["Osa", "Iana", "Jäger", "Nomad"],
		correct: 2,
		image: "images/defenders.jpeg"
	},
	{
		content: "What wins a rounnd in the Bomb mode in Rainbow Six Siege?",
		answers: ["Defend or secure one bomb site", "Secure two rooms",  "Secure a hostage", "Eliminate the other team"],
		correct: 3,
		image: "images/bomb.webp"
	},
	{
		content: "Which game feature was introduced to Counter-Strike maps to reduce lag compensation?",
		answers: ["Sub-tick updates", "Battle passes", "Character abilities", "Hero selection"],
		correct: 0,
		image: "images/cs2.webp"
	},
	{
		content: "In Counter-Strike, which map has a B site near an Apartment?",
		answers: ["Inferno", "Mirage", "Dust II", "Overpass"],
		correct: 1,
		image: "images/ancient.webp"
	},
	{
		content: "Which Rainbow Six Siege defender can use an armor plating system?",
		answers: ["Rook", "Vigil", "Valkyrie", "Mozzie"],
		correct: 0,
		image: "images/armour.png"
	},
	{
		content: "When did Rainbow Six Siege come out?",
		answers: ["2016", "2008", "1998", "2015"],
		correct: 3,
		image: "images/one.jpg"
	}
];

if (localStorage.getItem("newQuestions") != null) {
	const newQuestions = JSON.parse(localStorage.getItem("newQuestions"));

	newQuestions.forEach((question) => {
		questions.push(question);
	});
}