addLayer("H", {upgrades: {11: {
    title: "Gaseous",
    description: "Multiply Atom gain By 1.5",
    cost: new Decimal(1),
    },
    12: {
    title: "Bonding",
    description: "Multiply Atom gain By 2",
    cost: new Decimal(2),
    unlocked() { return hasUpgrade('H', 11) },
    },
    13: {
    title: "Deuterium",
    description: "Multiply Atom gain By 1.5 and Hydrogen Gain by 1.5",
    cost: new Decimal(3),
    unlocked() { return hasUpgrade('H', 12) },
    },
    14: {
    title: "Tritium",
    description: "Multiply Atom gain By Itself",
    cost: new Decimal(4),
    unlocked() { return hasUpgrade('H', 13) },
    effect() {
        return player.points.add(1).log(5).add(1).pow(0.3) // Calculates the bonus
    },
    effectDisplay() {
        return format(upgradeEffect(this.layer, this.id)) + "x" // Displays "Currently: 2.50x" on the button
    },
    },
    21: {
    title: "Even More Bonds I Guess?",
    description: "Multiply Hydrogen Gain by 2",
    cost: new Decimal(5),
    unlocked() { return hasUpgrade('H', 14) },
    },
    22: {
    title: "Quadtium?",
    description: "Multiply Atom Gain by Hydrogen",
    cost: new Decimal(15),
    unlocked() { return hasUpgrade('H', 21) },
    effect() {
        return player.H.points.add(1).log(5).add(1).pow(0.3) // Calculates the bonus
    },
    effectDisplay() {
        return format(upgradeEffect(this.layer, this.id)) + "x" // Displays "Currently: 2.50x" on the button
    },
    },
    23: {
    title: "Liquid Hydrogen",
    description: "Multiply Hydrogen by Atoms",
    cost: new Decimal(25),
    unlocked() { return hasUpgrade('H', 22) },
    effect() {
        return player.points.add(1).log(10).add(1).pow(0.3) // Calculates the bonus
    },
    effectDisplay() {
        return format(upgradeEffect(this.layer, this.id)) + "x" // Displays "Currently: 2.50x" on the button
    },
    },
    24: {
    title: "Multiple Hydrogens",
    description: "Multiply Atom gain By 3 and Unlock Carbon",
    cost: new Decimal(40),
    unlocked() { return hasUpgrade('H', 23) },
    },
    },
    name: "Hydrogen", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "H", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#d4d4d4",
    requires: new Decimal(10), // Can be a function that takes requirement increases into account
    resource: "Hydrogen", // Name of prestige currency
    baseResource: "Atoms", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.5, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        if (hasUpgrade('H', 11))mult = mult.times(1.5)
        if (hasUpgrade('H', 21))mult = mult.times(2)
        if (hasUpgrade('H', 23))mult = mult.times(player.points.add(1).log(10).add(1).pow(0.3))
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    row: 0, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "H", description: "H: Reset for Hydrogen", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return true}
})

addLayer("C",
    name: "Hydrogen", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "H", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#656565",
    requires: new Decimal(1000), // Can be a function that takes requirement increases into account
    resource: "Carbon", // Name of prestige currency
    baseResource: "Atoms", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.5, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
})


