let modInfo = {
	name: "The Very Short Tree",
	author: "INcreMeNTaL-rgb, credits to Acamaeda and Jacorb",
	pointsName: "Fragments",
	modFiles: ["layers.js", "tree.js"],

	discordName: "",
	discordLink: "",
	initialStartPoints: new Decimal (0), // Used for hard resets and new players
	offlineLimit: 1,  // In hours
}

// Set your version in num and name
let VERSION = {
	num: "0.1",
	name: "The Very Short Tree",
}

let changelog = `<h1>Changelog:</h1><br>
	<h3>v0.0</h3><br>
		- Added Points.<br>
		- Added Fragments.
		- Added Basics.<br>
		- Added Prestige Points.<br>
		- Added a lot of upgrades and milestones.<br>
		- Added a lot of features.<br>`

let winText = `Congratulations! You have reached the end and beaten this game, but for now...`

// If you add new functions anywhere inside of a layer, and those functions have an effect when called, add them here.
// (The ones here are examples, all official functions are already taken care of)
var doNotCallTheseFunctionsEveryTick = ["blowUpEverything"]

function getStartPoints(){
    return new Decimal(modInfo.initialStartPoints)
}

// Determines if it should show points/sec
function canGenPoints(){
	return true
}

// Calculate points/sec!
function getPointGen() {
	if(!canGenPoints())
		return new Decimal(0)

	let gain = new Decimal(1)
	if (hasUpgrade('Po', 11)) gain = gain.times(1.5)
	if (hasUpgrade('Po', 12)) gain = gain.times(2)
	if (hasUpgrade('Po', 13)) gain = gain.times(1.75)
	if (hasUpgrade('Po', 14)) gain = gain.times(player.points.add(1).log10().add(1))
	if (hasUpgrade('Po', 15)) gain = gain.times(player.Po.points.add(1).log10().add(1))
	if (hasUpgrade('Po', 23)) gain = gain.times(player.points.add(1).log10().add(1).pow(0.1))
	if (hasUpgrade('Po', 24)) gain = gain.times(player.Po.points.add(1).log10().add(1).pow(0.1))
	if (hasMilestone('Po', 0)) gain = gain.times(4)
	if (hasMilestone('Po', 1)) gain = gain.times(5)
	if (hasUpgrade('Po', 31)) gain = gain.times(3)
	if (hasUpgrade('Po', 32)) gain = gain.times(player.Po.points.add(1).log10().add(1).pow(0.2))
	if (hasUpgrade('Po', 33)) gain = gain.times(player.Po.points.add(1).log10().add(1).pow(0.2))
	if (hasMilestone('Bc', 6)) gain = gain.times(10)
	gain = gain.times(buyableEffect('Bc', 11))
	if (hasMilestone('Bc', 12)) gain = gain.times(3)
	if (hasMilestone('Bc', 15)) gain = gain.times(5)
	if (hasUpgrade('Pr', 11)) gain = gain.times(20)
	if (hasMilestone('Pr', 0)) gain = gain.times(20)
	if (hasUpgrade('Pr', 12)) gain = gain.times(player.Pr.points.times(player.Bc.points).add(1).log10().add(1))
	if (hasUpgrade('Pr', 13)) gain = gain.times(getBuyableAmount('Bc', 11).add(getBuyableAmount('Bc', 12)).add(1).add(1))
	if (hasUpgrade('Pr', 21)) gain = gain.times(10)
	if (hasUpgrade('Pr', 31)) gain = gain.times(1000000)
	if (hasUpgrade('Pr', 32)) gain = gain.times(1000000000)
	if (hasMilestone('Up', 0)) gain = gain.times(1000000)
	gain = gain.times(buyableEffect('Pr', 11))
	if (hasUpgrade('Upr', 11)) gain = gain.times(1000)
	return gain
}

// You can add non-layer related variables that should to into "player" and be saved here, along with default values
function addedPlayerData() { return {
}}

// Display extra things at the top of the page
var displayThings = [
]

// Determines when the game "ends"
function isEndgame() {
	return player.Pr.points.gte(new Decimal(1e32))
}



// Less important things beyond this point!

// Style for the background, can be a function
var backgroundStyle = {

}

// You can change this if you have things that can be messed up by long tick lengths
function maxTickLength() {
	return(3600) // Default is 1 hour which is just arbitrarily large
}

// Use this if you need to undo inflation from an older version. If the version is older than the version that fixed the issue,
// you can cap their current resources with this.
function fixOldSave(oldVersion){
}
