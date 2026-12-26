addLayer("Po", {upgrades: { 11: {
        title: "Fragment Boost I",
        description: "Increase fragment gain by 50%",
        cost: new Decimal(1),
    },
    12: {
        title: "Fragment Boost II",
        description: "Multiply fragment gain by 2",
        cost: new Decimal(2),
        unlocked() { return hasUpgrade('Po', 11) },
    },
    13: {
        title: "Fragment Boost III",
        description: "Multiply fragment gain by 1.75",
        cost: new Decimal(3),
        unlocked() { return hasUpgrade('Po', 12) },
    },
    14: {
        title: "Fragment Synergy I",
        description: "Multiply fragement gain by itself",
        cost: new Decimal(5),
        unlocked() { return hasUpgrade('Po', 13) },
    },
    15: {
        title: "Point-Fragment Synergy I",
        description: "Multiply fragement gain by points + 1",
        cost: new Decimal(10),
        unlocked() { return hasUpgrade('Po', 14) },
    },
    21: {
        title: "Point Boost I",
        description: "Multiply point gain by 50%",
        cost: new Decimal(15),
        unlocked() { return hasUpgrade('Po', 15) },
    },
    22: {
        title: "Point Boost II",
        description: "Multiply point gain by 100%",
        cost: new Decimal(25),
        unlocked() { return hasUpgrade('Po', 21) },
    },
    23: {
        title: "Fragment Synergy II",
        description: "Weakly multiply fragment gain by itself",
        cost: new Decimal(50),
        unlocked() { return hasUpgrade('Po', 22) },
    },
    24: {
        title: "Point-Fragment Synergy II",
        description: "Weakly multiply fragment gain by points + 1",
        cost: new Decimal(100),
        unlocked() { return hasUpgrade('Po', 23) },
    },
    25: {
        title: "Milestone Unlock",
        description: "Unlocks milestones and Boost Points by 2",
        cost: new Decimal(150),
        unlocked() { return hasUpgrade('Po', 24) },
    },
    31: {
        title: "Fragment Boost IV",
        description: "Triple Fragment gain.",
        cost: new Decimal(1000),
        unlocked() { return hasMilestone('Po', 1) }, // Hidden until milestone 0 is completed!
        unlocked() { return hasUpgrade('Po', 25) },
    },
    32: {
        title: "Fragment Synergy III",
        description: "Fragment gain is multiplied by itself.",
        cost: new Decimal(1500),
        unlocked() { return hasMilestone('Po', 1) }, // Hidden until milestone 1 is completed!
        unlocked() { return hasUpgrade('Po', 31) },
    },
    33: {
        title: "Point-Fragment Synergy III",
        description: "Fragment gain is multiplied by points+1.",
        cost: new Decimal(2000),
        unlocked() { return hasMilestone('Po', 1) }, // Hidden until milestone 1 is completed!
        unlocked() { return hasUpgrade('Po', 32) },
    },
    34: {
        title: "Point Boost III",
        description: "Multiply point gain by 3",
        cost: new Decimal(5000),
        unlocked() { return hasMilestone('Po', 1) },
        unlocked() { return hasUpgrade('Po', 33) },
    },
    35: {
        title: "Point Boost IIII",
        description: "Multiply point gain by 9",
        cost: new Decimal(10000),
        unlocked() { return hasMilestone('Po', 1) },
        unlocked() { return hasUpgrade('Po', 34) },
    },
},
milestones: {
        0: {
            requirementDescription: "200 Points",
            effectDescription: "Multiply Fragment gain by 4 and Points gain by 3.",
            done() { return player.Po.points.gte(200) },
            unlocked() { return hasUpgrade('Po', 25) },
        },
        1: {
            requirementDescription: "500 Points",
            effectDescription: "Multiply Fragment gain by 5 and Unlock a new row of upgrades.",
            done() { return player.Po.points.gte(500) },
            unlocked() { return hasUpgrade('Po', 25) },
            unlocked() { return hasMilestone('Po', 0) },
        },
        2: {
            requirementDescription: "100000 Points",
            effectDescription: "Multiply Point gain by 3 and Unlock a new Layer.",
            done() { return player.Po.points.gte(100000) },
            unlocked() { return hasUpgrade('Po', 25) },
            unlocked() { return hasMilestone('Po', 1) },
        },
    },

    name: "Points", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "Po", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#ffffff",
    requires: new Decimal(10), // Can be a function that takes requirement increases into account
    resource: "Points", // Name of prestige currency
    baseResource: "Fragments", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.5, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
    	if (hasUpgrade('Po', 21)) mult = mult.times(1.5)
        if (hasUpgrade('Po', 22)) mult = mult.times(2)
        if (hasUpgrade('Po', 25)) mult = mult.times(2)
        if (hasMilestone('Po', 0)) mult = mult.times(3)
        if (hasUpgrade('Po', 34)) mult = mult.times(3)
        if (hasUpgrade('Po', 35)) mult = mult.times(9)
        if (hasMilestone('Po', 2)) mult = mult.times(3)
        if (hasMilestone('Bc', 0)) mult = mult.times(2)
        if (hasMilestone('Bc', 1)) mult = mult.times(1.5)
        if (hasMilestone('Bc', 2)) mult = mult.times(1.25)
        if (hasMilestone('Bc', 5)) mult = mult.times(3)
        if (hasMilestone('Bc', 16)) mult = mult.times(25)
        mult = mult.times(buyableEffect('Bc', 12))
        if (hasMilestone('Pr', 0)) mult = mult.times(10)
        if (hasUpgrade('Pr', 21)) mult = mult.times(10)
        mult = mult.times(buyableEffect('Pr', 12))
        if (hasUpgrade('Pr', 32)) mult = mult.times(0.00001)
        return mult
    },

    passiveGeneration() {
    if (hasMilestone('Bc', 0)) return 1 // Generates 100% of Points gain per second
    return 0
},

    doReset(resettingLayer) {
        if (layers[resettingLayer].row <= this.row) return

        // Keep 1 Po upgrade per Bc milestone after milestone 0
        let keptUpgrades = []
        let milestonesOwned = player.Bc ? player.Bc.milestones.length : 0
        let keepCount = Math.max(0, milestonesOwned - 1)
        let upgradeOrder = [11, 12, 13, 14, 15, 21, 22, 23, 24, 25, 31, 32, 33, 34, 35]

        for (let id of upgradeOrder) {
            if (keptUpgrades.length >= keepCount) break
            if (hasUpgrade("Po", id)) keptUpgrades.push(id)
        }

        // Keep Po milestones 0, 1, and 2 at Bc milestones 5, 10, and 15
        let keptMilestones = []
        if (hasMilestone("Bc", 5) && hasMilestone("Po", 0)) keptMilestones.push(0)
        if (hasMilestone("Bc", 10) && hasMilestone("Po", 1)) keptMilestones.push(1)
        if (hasMilestone("Bc", 15) && hasMilestone("Po", 2)) keptMilestones.push(2)

        layerDataReset("Po")
        player.Po.upgrades = keptUpgrades
        player.Po.milestones = keptMilestones
    },

    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    row: 0, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "P", description: "P: Reset for Points", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return true}
})

addLayer("Bc", {
    milestones: {
        0: {
            requirementDescription: "1 Basic",
            effectDescription: "Gain 100% of point reset gain per second and multiply point gain by 2",
            done() { return player.Bc.points.gte(1) },
        },
        1: {
            requirementDescription: "2 Basics",
            effectDescription: "Keep Point upgrade 11 and multiply point gain by 1.5",
            done() { return player.Bc.points.gte(2) },
            unlocked() { return hasMilestone('Bc', 0) },

        },
        2: {
            requirementDescription: "4 Basics",
            effectDescription: "Keep Point upgrade 12 and multiply point gain by 1.25",
            done() { return player.Bc.points.gte(4) },
            unlocked() { return hasMilestone('Bc', 1) },
        },
        3: {
            requirementDescription: "6 Basics",
            effectDescription: "Keep Point upgrade 13",
            done() { return player.Bc.points.gte(6) },
            unlocked() { return hasMilestone('Bc', 2) },
        },
        4: {
            requirementDescription: "8 Basics",
            effectDescription: "Keep Point upgrade 14",
            done() { return player.Bc.points.gte(8) },
            unlocked() { return hasMilestone('Bc', 3) },
        },
        5: {
            requirementDescription: "10 Basics",
            effectDescription: "Keep Point milestone 0 and Keep Point upgrade 15 plus multiply point gain by 3",
            done() { return player.Bc.points.gte(10) },
            unlocked() { return hasMilestone('Bc', 4) },
        },
        6: {
            requirementDescription: "15 Basics",
            effectDescription: "Keep Point upgrade 21 and Mutiply fragment gain by 10, yes, 10",
            done() { return player.Bc.points.gte(15) },
            unlocked() { return hasMilestone('Bc', 5) }
        },
        7: {
            requirementDescription: "25 Basics",
            effectDescription: "Keep Point upgrade 22",
            done() { return player.Bc.points.gte(25) },
            unlocked() { return hasMilestone('Bc', 6) }
        },
        8: {
            requirementDescription: "50 Basics",
            effectDescription: "Keep Point upgrade 23",
            done() { return player.Bc.points.gte(50) },
            unlocked() { return hasMilestone('Bc', 7) }
        },
        9: {
            requirementDescription: "75 Basics",
            effectDescription: "Keep Point upgrade 24",
            done() { return player.Bc.points.gte(75) },
            unlocked() { return hasMilestone('Bc', 8) }
        },
        10: {
            requirementDescription: "100 Basics",
            effectDescription: "Keep Point milestone 1 and Keep Point upgrade 25 and Unlock Basics Buyable 1 and multiply basics gain by 2",
            done() { return player.Bc.points.gte(100) },
            unlocked() { return hasMilestone('Bc', 9) }
        },
        11: {
            requirementDescription: "150 Basics",
            effectDescription: "Keep Point upgrade 31 and Multiply Basics gain by 3",
            done() { return player.Bc.points.gte(150) },
            unlocked() { return hasMilestone('Bc', 10) }
        },
        12: {
            requirementDescription: "200 Basics",
            effectDescription: "Keep Point upgrade 32 and Multiply fragment gain by 3",
            done() { return player.Bc.points.gte(200) },
            unlocked() { return hasMilestone('Bc', 11) }
        },
        13: {
            requirementDescription: "300 Basics",
            effectDescription: "Keep Point upgrade 33 and Multiply Basics gain by 2",
            done() { return player.Bc.points.gte(300) },
            unlocked() { return hasMilestone('Bc', 12) }
        },
        14: {
            requirementDescription: "500 Basics",
            effectDescription: "Keep Point upgrade 34",
            done() { return player.Bc.points.gte(500) },
            unlocked() { return hasMilestone('Bc', 13) }
        },
        15: {
            requirementDescription: "750 Basics",
            effectDescription: "Keep Point upgrade 35 and Keep Point milestone 2 and Unlock One More Buyable",
            done() { return player.Bc.points.gte(750) },
            unlocked() { return hasMilestone('Bc', 14) }
        },
        16: {
            requirementDescription: "1000 Basics",
            effectDescription: "Unlock a new layer and multiply fragment gain by 5 and point gain by 25",
            done() { return player.Bc.points.gte(1000) },
            unlocked() { return hasMilestone('Bc', 15) }
        },
    },
    buyables: {
    11: {
        title: "Fragment Booster", // Name shown at the top of the button
        cost(x) { // x is how many times you've already bought it (starts at 0)
            return new Decimal(1.3).pow(x).times(25) // Costs 5, 10, 20, 40...
        },
        effect(x) { // Bonus calculated from amount owned (x)
            return new Decimal(1.25).pow(x) // Multiplies by 1.5x per purchase
        },
        display() {
            return "Multiply Fragment gain by 1.25x per level.\n\
            Cost: " + format(tmp[this.layer].buyables[this.id].cost) + " Basics\n\
            Amount: " + formatWhole(getBuyableAmount(this.layer, this.id)) + "\n\
            Currently: " + format(tmp[this.layer].buyables[this.id].effect) + "x"
        },
        canAfford() {
            return player[this.layer].points.gte(this.cost())
        },
        buy() {
            player[this.layer].points = player[this.layer].points.sub(this.cost())
            setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
        },
        unlocked() { return hasMilestone('Bc', 10) }
    },
     12: {
        title: "Point Booster", // Name shown at the top of the button
        cost(x) { // x is how many times you've already bought it (starts at 0)
            return new Decimal(1.25).pow(x).times(35) // Costs 5, 10, 20, 40...
        },
        effect(x) { // Bonus calculated from amount owned (x)
            return new Decimal(1.15).pow(x) // Multiplies by 1.5x per purchase
        },
        display() {
            return "Multiply Point gain by 1.15x per level.\n\
            Cost: " + format(tmp[this.layer].buyables[this.id].cost) + " Basics\n\
            Amount: " + formatWhole(getBuyableAmount(this.layer, this.id)) + "\n\
            Currently: " + format(tmp[this.layer].buyables[this.id].effect) + "x"
        },
        canAfford() {
            return player[this.layer].points.gte(this.cost())
        },
        buy() {
            player[this.layer].points = player[this.layer].points.sub(this.cost())
            setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
        },
        unlocked() { return hasMilestone('Bc', 15) },
        purchaseLimit: new Decimal(15),
    },
},
    automate() {
        if (hasMilestone("Pr", 1)) { // Replace with whatever milestone or upgrade unlocks the autobuyer
            buyBuyable("Bc", 11)
            buyBuyable("Bc", 12)
        }
    },
    name: "Basics", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "Bc", // This appears on the layer's node. Default is the id with the first letter capitalized
    branches: ["Po"],
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#84e4ff",
    requires: new Decimal(500000), // Can be a function that takes requirement increases into account
    resource: "Basics", // Name of prestige currency
    baseResource: "Points", // Name of resource prestige is based on
    baseAmount() {return player.Po.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.45, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        if (hasMilestone('Bc', 10)) mult = mult.times(2);
        if (hasMilestone('Bc', 11)) mult = mult.times(3);
        if (hasMilestone('Bc', 13)) mult = mult.times(2);
        if (hasMilestone('Pr', 0)) mult = mult.times(5);
        if (hasUpgrade('Pr', 21)) mult = mult.times(10);
        mult = mult.times(buyableEffect('Pr', 13));
        return mult
    },

        doReset(resettingLayer) {
        if (layers[resettingLayer].row <= this.row) return

        let keep = []
        if (resettingLayer == "Pr") keep.push("milestones") // Replace "Pr" with your new layer's exact ID

        layerDataReset("Bc", keep)
    },

    passiveGeneration() {
        if (hasMilestone('Pr', 0)) return 1 // Generates 100% of Basics gain per second
        return 0
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    row: 1, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "B", description: "B: Reset for Basics", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown() { return hasMilestone('Po', 2) || player.Bc.points.gt(0) || player.Pr.points.gt(0) },
})

addLayer("Pr", {upgrades: {
    11: {
        title: "Whoa!",
        description: "Multiply Fragment gain by 20",
        cost: new Decimal(5),
    },
    12: {
        title: "Prestige-Basics Boost",
        description: "Multiply Fragment gain by Points and Basics",
        cost: new Decimal(25),
        unlocked() { return hasUpgrade('Pr', 11) },
    },
    13: {
        title: "Buyable Boost",
        description: "Multiply Fragment gain by Basics Buyable 1 and 2",
        cost: new Decimal(50),
        unlocked() { return hasUpgrade('Pr', 12) },
    },
    21: {
        title: "Big Multiplier",
        description: "Multiply Fragments gain by 10 and Points gain by 10 and Basics gain by 10",
        cost: new Decimal(100),
        unlocked() { return hasUpgrade('Pr', 13) },
    },
    22: {
        title: "Buyable Unlocker",
        description: "Unlock 4 new Prestige Buyables and Multiply Prestige Point gain by 3",
        cost: new Decimal(150),
        unlocked() { return hasUpgrade('Pr', 21) },
    },
    23: {
        title: "Prestige Booster",
        description: "Multiply Prestige Point Gain By 5",
        cost: new Decimal(300),
        unlocked() { return hasUpgrade('Pr', 22)}
    },
    31: {
        title: "I love Boosts",
        description: "Multiply Fragment Gain by 1000000",
        cost: new Decimal(1e15),
        unlocked() { return hasUpgrade('Pr', 23)}
    },
    32: {
        title: "Hmm...",
        description: "Multiply Fragment Gain by 1000000000 but Divide Points by 100000",
        cost: new Decimal(1e17),
        unlocked() { return hasUpgrade('Pr', 31)}
    },
    33: {title: "Layer?",
        description: "Unlock Upgrade Points and Upgrade Power",
        cost: new Decimal(1e22),
        unlocked() { return hasUpgrade('Pr', 32)}
    },
},
    milestones: {
        0: {
            requirementDescription: "1 Prestige Points",
            effectDescription: "Multiply Fragment gain by 20 and Point gain by 10 and Basics gain by 5 and keep all basic milestones on reset and gain 100% of Basics gain per second",
            done() { return player.Pr.points.gte(1) },
        },
        1: {
            requirementDescription: "75 Prestige Points",
            effectDescription: "Autobuy Basics Buyables 1 and 2",
            done() { return player.Pr.points.gte(75) },
            unlocked() { return hasMilestone('Pr', 0)}
        },
    },
    buyables: {
    11: {
        title: "Fragment Doubler", // Name shown at the top of the button
        cost(x) { // x is how many times you've already bought it (starts at 0)
            return new Decimal(2.5).pow(x).times(100) // Costs 5, 10, 20, 40...
        },
        effect(x) { // Bonus calculated from amount owned (x)
            return new Decimal(2).pow(x) // Multiplies by 2x per purchase
        },
        display() {
            return "Multiply Fragment gain by 2x per level.\n\
            Cost: " + format(tmp[this.layer].buyables[this.id].cost) + " Prestige Points\n\
            Amount: " + formatWhole(getBuyableAmount(this.layer, this.id)) + "\n\
            Currently: " + format(tmp[this.layer].buyables[this.id].effect) + "x"
        },
        canAfford() {
            return player[this.layer].points.gte(this.cost())
        },
        buy() {
            player[this.layer].points = player[this.layer].points.sub(this.cost())
            setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
        },
        unlocked() { return hasUpgrade('Pr', 22) },
        purchaseLimit: new Decimal(55),
    },
     12: {
        title: "Point One and Half-er", // Name shown at the top of the button
        cost(x) { // x is how many times you've already bought it (starts at 0)
            return new Decimal(2.25).pow(x).times(100) // Costs 5, 10, 20, 40...
        },
        effect(x) { // Bonus calculated from amount owned (x)
            return new Decimal(1.5).pow(x) // Multiplies by 1.5x per purchase
        },
        display() {
            return "Multiply Point gain by 1.5x per level.\n\
            Cost: " + format(tmp[this.layer].buyables[this.id].cost) + " Prestige Points\n\
            Amount: " + formatWhole(getBuyableAmount(this.layer, this.id)) + "\n\
            Currently: " + format(tmp[this.layer].buyables[this.id].effect) + "x"
        },
        canAfford() {
            return player[this.layer].points.gte(this.cost())
        },
        buy() {
            player[this.layer].points = player[this.layer].points.sub(this.cost())
            setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
        },
        unlocked() { return hasUpgrade('Pr', 22) },
        purchaseLimit: new Decimal(70),
    },
    13: {
        title: "Basic Doubler", // Name shown at the top of the button
        cost(x) { // x is how many times you've already bought it (starts at 0)
            return new Decimal(3).pow(x).times(100)
        },
        effect(x) {
            return new Decimal(2).pow(x)
        },
        display() {
            return "Multiply Basics gain by 2x per level.\n\
            Cost: " + format(tmp[this.layer].buyables[this.id].cost) + " Prestige Points\n\
            Amount: " + formatWhole(getBuyableAmount(this.layer, this.id)) + "\n\
            Currently: " + format(tmp[this.layer].buyables[this.id].effect) + "x"
        },
        canAfford() {
            return player[this.layer].points.gte(this.cost())
        },
        buy() {
            player[this.layer].points = player[this.layer].points.sub(this.cost())
            setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
        },
        unlocked() { return hasUpgrade('Pr', 22) },
        purchaseLimit: new Decimal(60),
    },
    14: {
        title: "Prestige One and a 2/10 and 5/100-er", // Name shown at the top of the button
        cost(x) { // x is how many times you've already bought it (starts at 0)
            return new Decimal(1.75).pow(x).times(100)
        },
        effect(x) {
            return new Decimal(1.25).pow(x)
        },
        display() {
            return "Multiply Prestige Point gain by 1.25x per level.\n\
            Cost: " + format(tmp[this.layer].buyables[this.id].cost) + " Prestige Points\n\
            Amount: " + formatWhole(getBuyableAmount(this.layer, this.id)) + "\n\
            Currently: " + format(tmp[this.layer].buyables[this.id].effect) + "x"
        },
        canAfford() {
            return player[this.layer].points.gte(this.cost())
        },
        buy() {
            player[this.layer].points = player[this.layer].points.sub(this.cost())
            setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
        },
        unlocked() { return hasUpgrade('Pr', 22) },
        purchaseLimit: new Decimal(17),
    },
},
automate() {
        if (hasMilestone("Up", 0)) { // Replace with whatever milestone or upgrade unlocks the autobuyer
            buyBuyable("Pr", 11)
            buyBuyable("Pr", 12)
            buyBuyable("Pr", 13)
            buyBuyable("Pr", 14)
        }
    },
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#31aeb0",
    requires: new Decimal(5e12), // Can be a function that takes requirement increases into account
    resource: "Prestige Points", // Name of prestige currency
    baseResource: "Points", // Name of resource prestige is based on
    baseAmount() {return player.Po.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    branches: ["Bc"],
    exponent: 0.5, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        if (hasUpgrade('Pr', 22)) mult = mult.times(3);
        mult = mult.times(buyableEffect('Pr', 14));
        if (hasUpgrade('Pr', 23)) mult = mult.times(5);
        return mult
    },

        doReset(resettingLayer) {
        if (layers[resettingLayer].row <= this.row) return

        let keep = []
        if (resettingLayer == "Up") {
            keep.push("milestones")
            keep.push("upgrades")
        }

        layerDataReset("Pr", keep)
        },

    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    passiveGeneration() {
        if (hasMilestone('Up', 0)) return 1 // Generates 100% of Basics gain per second
        return 0
    },
    row: 2, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "P1", description: "P1: Reset for Prestige Points", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown() { return hasMilestone('Bc', 16) || player.Pr.points.gt(0) },
})

addLayer("Up",{milestones: {
        0: {
            requirementDescription: "1 Upgrade Point",
            effectDescription: "Multiply Fragments By 1000000 and keep everything Prestige also Autobuy Prestige Buyable",
            done() { return player.Up.points.gte(1) },
        },
},
position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#fffb00",
    requires: new Decimal(1e25), // Can be a function that takes requirement increases into account
    resource: "Upgrade Points", // Name of prestige currency
    baseResource: "Prestige Points", // Name of resource prestige is based on
    baseAmount() {return player.Pr.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    branches: ["Pr"],
    exponent: 0.5, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    row: 3, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "P1", description: "P1: Reset for Prestige Points", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown() { return hasUpgrade('Pr', 33) || player.Up.points.gt(0) },
})

addLayer("Upr",{
    tabFormat: [
        "main-display",
        "resource-display",
        "blank",
        "milestones",
        "buyables",
        "upgrades",
    ],
        upgrades: {
        11: {
            title: "Me Like Upgrade",
            description: "Start the upgrade tree. Multiply Fragment gain by 1000.",
            cost: new Decimal(10),
        },
        21: {
            title: "Left Branch: Synergy",
            description: "Basics boost Prestige Points.",
            cost: new Decimal(20),
            branches:[11], // Draws a line connecting 21 up to 11
            unlocked() { return hasUpgrade(this.layer, 11) },
        },
        22: {
            title: "Right Branch: Insanity",
            description: "Hectuple Basics gain.",
            cost: new Decimal(20),
            branches:[11], // Draws a line connecting 22 up to 11
            unlocked() { return hasUpgrade(this.layer, 11) },
        },
        31: {
            title: "B.O.O.S.T",
            description: "Multiply all previous currencies by 10.",
            cost: new Decimal(10),
            branches:[21, 22], // Draws two lines connecting 31 to both 21 and 22
            unlocked() { return hasUpgrade(this.layer, 21) && hasUpgrade(this.layer, 22) },
        },
    },

position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#00ffea",
    requires: new Decimal(1), // Can be a function that takes requirement increases into account
    resource: "Upgrade Power", // Name of prestige currency
    baseResource: "Upgrade Points", // Name of resource prestige is based on
    baseAmount() {return player.Up.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    branches: ["Pr"],
    exponent: 0.5, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    passiveGeneration() {
        if (hasMilestone('Up', 0)) return 1
        return 0
    },
    row: 3, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "P1", description: "P1: Reset for Prestige Points", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown() { return hasMilestone('Up', 0) || player.Upr.points.gt(0) },
})
