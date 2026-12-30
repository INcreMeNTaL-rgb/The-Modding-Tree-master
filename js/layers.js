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
    branches: ["C", "O"],
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#e0e0e0",
    requires: new Decimal(10), // Can be a function that takes requirement increases into account
    resource: "Hydrogen", // Name of prestige currency
    baseResource: "Atoms", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.5, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        if (hasUpgrade('H', 13))mult = mult.times(1.5)
        if (hasUpgrade('H', 21))mult = mult.times(2)
        if (hasUpgrade('H', 23))mult = mult.times(player.points.add(1).log10().add(1).pow(0.3))
        if (hasUpgrade('C', 13))mult = mult.times(10)
        if (hasUpgrade('C', 14))mult = mult.times(player.points.add(1).log10().add(1).pow(0.5))
        if (hasUpgrade('O', 12))mult = mult.times(3)
        return mult
    },

    automate() {
        if (hasMilestone("C", 2)) {
            let ids = [11, 12, 13, 14, 21, 22, 23, 24]
            for (let id of ids) {
                buyUpgrade("H", id)
            }
        }
    },

    passiveGeneration() {
        if (hasMilestone('C', 0)) return 1
        return 0
    },

    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    row: 0, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "h", description: "H: Reset for Hydrogen", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return true}
})

addLayer("C", {milestones: {
    0: {
        requirementDescription: "1 Carbon",
        effectDescription: "Gain 100% of Hydrogen Reset Gain per Second and Multiply Atom gain By 4.",
        done() { return player.C.points.gte(1) },
    },
    1: {
        requirementDescription: "2 Carbon",
        effectDescription: "Multiply Atom gain By 3.",
        done() { return player.C.points.gte(2) },
        unlocked() { return hasMilestone('C', 0) },
    },
    2: {
        requirementDescription: "4 Carbon",
        effectDescription: "Multiply Atom gain By Carbon Amount x 3 and Autobuy Hydrogen Upgrades.",
        done() { return player.C.points.gte(4) },
        unlocked() { return hasMilestone('C', 1) },
        effect() {
        return player.C.points.add(1).times(3) // Calculates the bonus
    },
    effectDisplay() {
        return format(upgradeEffect(this.layer, this.id)) + "x" // Displays "Currently: 2.50x" on the button
    },
    },
    3: {
        requirementDescription: "5 Carbon",
        effectDescription: "Multiply Atom gain by 5 and Unlock some Carbon Upgrades.",
        done() { return player.C.points.gte(5) },
        unlocked() { return hasMilestone('C', 2) },
    },
},
upgrades: {11: {
    title: "Oxygen yet?!",
    description: "Multiply Atom gain By Hydrogen again",
    cost: new Decimal(5),
    unlocked() { return hasMilestone('C', 3) },
    effect() {
        return player.H.points.add(1).log(5).add(1) // Calculates the bonus
    },
    effectDisplay() {
        return format(upgradeEffect(this.layer, this.id)) + "x" // Displays "Currently: 2.50x" on the button
    },
    },
    12: {
    title: "I Love Graphene",
    description: "Reduce Carbon Cost By itself and Multiply Atom gain By 10",
    cost: new Decimal(6),
    unlocked() { return hasUpgrade('C', 11) && hasMilestone('C', 3) },
    effect() {
    return player.C.points.add(1) // Calculates the bonus
    },
    effectDisplay() {
        return format(upgradeEffect(this.layer, this.id)) + "x" // Displays "Currently: 2.50x" on the button
    },
    },
    13: {
    title: "Methane",
    description: "Reduce Carbon Cost By 10 and Multiply Hydrogen and Atom gain by 10",
    cost: new Decimal(7),
    unlocked() { return hasUpgrade('C', 12) && hasMilestone('C', 3) },
    },
    14: {
    title: "Carboxygen",
    description: "Unlock Oxygen and Multiply Hydrogen Gain by Atoms",
    cost: new Decimal(9),
    unlocked() { return hasUpgrade('C', 13) && hasMilestone('C', 3) },
    },
},
    name: "Carbon", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "C", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#656565",
    requires: new Decimal(1000), // Can be a function that takes requirement increases into account
    resource: "Carbon", // Name of prestige currency
    baseResource: "Atoms", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 1.5, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        if (hasUpgrade('C', 12))mult = mult.div(player.C.points.add(1))
        if (hasUpgrade('C', 13))mult = mult.div(10)
        if (hasUpgrade('O', 12))mult = mult.div(3)
        if (hasUpgrade('O', 22))mult = mult.div(player.O.points.log10().add(1))
        return mult
    },

    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    row: 1, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "c", description: "C: Reset for Carbon", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown() {
        return hasUpgrade('H', 24) || player[this.layer].points.gt(0)
    },

})

addLayer("O", {upgrades: {11: {
    title: "Molecular Oxygen",
    description: "Multiply Oxygen by 5 and Atom gain by Oxygen",
    cost: new Decimal(1),
    effect() {
    return player.O.points.pow(0.2).add(1) // Calculates the bonus
    },
    effectDisplay() {
        return format(upgradeEffect(this.layer, this.id)) + "x" // Displays "Currently: 2.50x" on the button
    },
    },
    12: {
    title: "Ozone",
    description: "Multiply Everything by 3",
    cost: new Decimal(10),
    unlocked() { return hasUpgrade('O', 11) },
    },
    13: {
    title: "One More Row",
    description: "Multiply Oxygen by Carbon",
    cost: new Decimal(100),
    unlocked() { return hasUpgrade('O', 12) },
    effect() {
    return player.C.points.add(1) // Calculates the bonus
    },
    effectDisplay() {
        return format(upgradeEffect(this.layer, this.id)) + "x" // Displays "Currently: 2.50x" on the button
    },
    },
    21: {
    title: "Otom",
    description: "Multiply Atoms by Oxygen",
    cost: new Decimal(1000),
    unlocked() { return hasUpgrade('O', 13) },
    effect() {
    return player.O.points.log10().add(1) // Calculates the bonus
    },
    effectDisplay() {
        return format(upgradeEffect(this.layer, this.id)) + "x" // Displays "Currently: 2.50x" on the button
    },
    },
    22: {
    title: "CO2 (Don't Worry no Layer Yet)",
    description: "Multiply Carbon by Oxygen",
    cost: new Decimal(5000),
    unlocked() { return hasUpgrade('O', 21) },
    effect() {
    return player.O.points.log10().add(1) // Calculates the bonus
    },
    effectDisplay() {
        return format(upgradeEffect(this.layer, this.id)) + "x" // Displays "Currently: 2.50x" on the button
    },
    },
},
name: "Oxygen", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "O", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#acf1ff",
    requires: new Decimal(1e9), // Can be a function that takes requirement increases into account
    resource: "Oxygen", // Name of prestige currency
    baseResource: "Atoms", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.5, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        if (hasUpgrade('O', 11))mult = mult.times(5)
        if (hasUpgrade('O', 12))mult = mult.times(3)
        if (hasUpgrade('O', 13))mult = mult.times(player.C.points.add(1))
        return mult
    },
    
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    row: 1, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "o", description: "O: Reset for Oxygen", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown() {
        return hasUpgrade('C', 14) || player[this.layer].points.gt(0)
    },
})