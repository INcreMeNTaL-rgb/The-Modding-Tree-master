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
        if (inChallenge("W", 12)) {
        mult = mult.pow(0.5); // square-root nerf
        }
        if (hasMilestone('W', 2))mult = mult.times(player.W.points.log10())
        if (hasMilestone('W', 3))mult = mult.times(1e12)
        return mult
    },

    automate() {
        if (hasMilestone("C", 2)) {
            let ids = [11, 12, 13, 14, 21, 22, 23, 24]
            for (let id of ids) {
                buyUpgrade("H", id)
            }
        }
        if (hasMilestone("W", 0)) {
            let ids = [11, 12, 13, 14, 21, 22, 23, 24]
            for (let id of ids) {
                buyUpgrade("H", id)
            }
        }
    },

    doReset(resettingLayer) {
        if (layers[resettingLayer].row <= this.row) return

        let keep = []
        if (hasMilestone("W", 0)) keep.push("upgrades") // Only keeps when you have H2O milestone 0

        layerDataReset("H", keep)
    },

    passiveGeneration() {
        if (hasMilestone('C', 0)) return 1
        if (hasMilestone('W', 0)) return 1
        return 0
    },

        gainExp() { // Calculate the exponent on main currency from bonuses
        let exp = new Decimal(1)
        if (hasMilestone('W', 1)) exp = exp.times(1.1)
        return exp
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
    effect() {
        return player.points.add(1).log10().add(1).pow(0.5) // Calculates the bonus
    },
    effectDisplay() {
        return format(upgradeEffect(this.layer, this.id)) + "x" // Displays "Currently: 2.50x" on the button
    },
    },
},
    name: "Carbon", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "C", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: -5, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    branches: ["CD", "G"],
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#656565",
    requires: new Decimal(500), // Can be a function that takes requirement increases into account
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
        if (hasUpgrade('CD', 11))mult = mult.div(player.CD.points)
        if (hasUpgrade('CD', 13))mult = mult.div(1e10)
        return mult
    },

    automate() {
        if (hasMilestone("W", 0)) {
            let ids = [11, 12, 13, 14]
            for (let id of ids) {
                buyUpgrade("C", id)
            }
        }
    },

    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
        autoPrestige() {
        return hasMilestone('W', 0) // Automatically resets for Carbon whenever affordable
    },
        canBuyMax() {
        return hasMilestone('W', 0) // Allows buying max Carbon at once
    },
    row: 1, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "c", description: "C: Reset for Carbon", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown() {
        return hasUpgrade('H', 24) || player[this.layer].points.gt(0) || player.W.points.gt(0)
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
    23: {
    title: "H2O!",
    description: "Unlock Water and Multiply Oxygen by 5",
    cost: new Decimal(10000),
    unlocked() { return hasUpgrade('O', 11) },
    },
},
name: "Oxygen", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "O", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 5, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    branches: ["W", "CD"],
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
        if (hasUpgrade('O', 23))mult = mult.times(5)
        if (inChallenge("W", 12)) {
        mult = mult.pow(0.5); // square-root nerf
        }
        if (hasUpgrade('CD', 14))mult = mult.times(1000)
        if (hasUpgrade('G', 12))mult = mult.times(player.G.points)
        if (hasMilestone('G', 0))mult = mult.times(1000000)
        if (hasMilestone('G', 1))mult = mult.times(1000000)
        return mult
    },

    automate() {
        if (hasMilestone("W", 0)) {
            let ids = [11, 12, 13, 21, 22, 23]
            for (let id of ids) {
                buyUpgrade("O", id)
            }
        }
    },

    passiveGeneration() {
        if (hasMilestone('W', 0)) return 1
        return 0
    },
    
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    row: 1, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "o", description: "O: Reset for Oxygen", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown() {
        return hasUpgrade('C', 14) || player[this.layer].points.gt(0) || player.W.points.gt(0)
    },
})

addLayer("W", {milestones: {
    0: {
        requirementDescription: "1 Water Droplet",
        effectDescription: "Gain 100% of Oxygen Reset Gain per Second and Multiply Atom gain By 100 plus Autobuy Everything Before Row 3.",
        done() { return player.W.points.gte(1) },
    },
    1: {
        requirementDescription: "2 Water Droplets",
        effectDescription: "Unlock Some Water Challenges and ^1.1 Hydrogen.",
        done() { return player.W.points.gte(2) },
        unlocked() { return hasMilestone('W', 0) },
    },
    2: {
        requirementDescription: "5e6 Water Droplets",
        effectDescription: "Boost Hydrogen Based on Water Droplets.",
        done() { return player.W.points.gte(5e6) },
        unlocked() { return hasMilestone('W', 1) },
    },
    3: {
        requirementDescription: "1e11 Water Droplets",
        effectDescription: "Hydrogen times 1e12.",
        done() { return player.W.points.gte(1e11) },
        unlocked() { return hasMilestone('W', 2) },
    },
},
challenges: {
    11: {
        name: "Down the Drain",
        challengeDescription: "Your Atom gain is Square Rooted.",
        goalDescription: "Reach 10,000 Atoms.",
        canComplete() { return player.points.gte(10000) },
        rewardDescription: "Atom Gain is Boosted by 1,000.",
        rewardEffect() { return 1000 },
        unlocked() { return hasMilestone('W', 1) },
    },
    12: {
        name: "Flooding",
        challengeDescription: "Every Dynamic Currency's Gain is Square Rooted (Excluding Row 3 and Above).",
        goalDescription: "Reach 1e17 Atoms.",
        canComplete() { return player.points.gte(1e17) },
        rewardDescription: "Atom Gain is Boosted by 1,000,000 and Unlock Carbon Dioxide.",
        rewardEffect() { return 1000000 },
        unlocked() { return hasMilestone('W', 1) && hasChallenge('W', 11) },
    },
    13: {
        name: "World Submerging",
        challengeDescription: "^0.2 Atoms.",
        goalDescription: "Reach 5 Carbon.",
        canComplete() { return player.C.points.gte(5) },
        rewardDescription: "Atom Gain is Boosted by 1,000,000 again.",
        rewardEffect() { return 1000000 },
        unlocked() { return hasMilestone('W', 1) && hasChallenge('W', 12) && hasUpgrade('CD', 12) },
    },
    14: {
        name: "Ocean Formation",
        challengeDescription: "^0.05 Atoms.",
        goalDescription: "Reach 1 Carbon.",
        canComplete() { return player.C.points.gte(1) },
        rewardDescription: "Atom Gain is Boosted by 1e10.",
        rewardEffect() { return 1e10 },
        unlocked() { return hasMilestone('W', 1) && hasChallenge('W', 13) && hasMilestone('G', 0) },
    },
},
    name: "Water Droplets",
    symbol: "W",
    row: 2,
    position: 0,
    color: "#38b6ff",

    resource: "Water Droplets",
    baseResource: "Hydrogen", // Text shown on the prestige button
    baseAmount() {return player.H.points},
    requires: new Decimal(1e9), // Needs Hydrogen × Oxygen >= 1,000 (e.g., 50 H and 20 O)
    type: "normal",
    exponent: 0.5,
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},
    gainMult() { return new Decimal(1) 
    },
    gainExp() { return new Decimal(1)  
    },
    layerShown() { return hasUpgrade('O', 23) || player[this.layer].points.gt(0) },
})

addLayer("CD", {upgrades: {11: {
    title: "Dusty Fumes",
    description: "Multiply Atoms and Carbon by CO2",
    cost: new Decimal(1),
    effect() {
    return player.CD.points.pow(0.7) // Calculates the bonus
    },
    effectDisplay() {
        return format(upgradeEffect(this.layer, this.id)) + "x" // Displays "Currently: 2.50x" on the button
    },
    },
    12: {
    title: "Absorption Into Water",
    description: "Multiply Atoms by 1e6 and Unlock A New Water Challenge",
    cost: new Decimal(2),
    unlocked() { return hasUpgrade('CD', 11) },
    },
    13: {
    title: "The Tree May Breathe... Maybe Not because there aren't any!",
    description: "Reduce Carbon's Cost by 1e10",
    cost: new Decimal(100),
    unlocked() { return hasUpgrade('CD', 12) }
    },
    14: {
    title: "But there is Sugar!",
    description: "Unlock Glucose and Multiply Oxygen by 1,000",
    cost: new Decimal(300),
    unlocked() { return hasUpgrade('CD', 13) }
    },
    15: {
    title: "3 Upgrades until Row 4",
    description: "Multiply Atoms by 100000",
    cost: new Decimal(2000),
    unlocked() { return hasUpgrade('CD', 14) && hasUpgrade('G', 14) }
    },
    21: {
    title: "More... More!",
    description: "Multiply Atoms by 1000000",
    cost: new Decimal(3000),
    unlocked() { return hasUpgrade('CD', 15) && hasUpgrade('G', 14) }
    },
    22: {
    title: "Almost There...",
    description: "Multiply Atoms by 10000000",
    cost: new Decimal(4000),
    unlocked() { return hasUpgrade('CD', 21) && hasUpgrade('G', 14) }
    },
    23: {
    title: "Yes!!!!!",
    description: "Multiply Atoms by 10000000 and Unlock Deoxyribose",
    cost: new Decimal(3000),
    unlocked() { return hasUpgrade('CD', 22) && hasUpgrade('G', 14) }
    },
},
buyables: {
  rows: 1,
  cols: 1,
  11: {
    title: "Greenhouse Effect",
      cost(x) {
    let amt = x || getBuyableAmount(this.layer, this.id);
    return new Decimal(10).mul(Decimal.pow(10, amt));
    },
    effect(x) {
      let amt = x || getBuyableAmount(this.layer, this.id);
      return Decimal.pow(50, amt);
    },
    display() {
  return `Multiply point gain by 50 per level.<br>
          Owned: ${formatWhole(getBuyableAmount(this.layer, this.id))}<br>
          Currently: ${format(this.effect())}x<br>
          Cost: ${format(this.cost())} Carbon Dioxide`;
},
    canAfford() {
      return player[this.layer].points.gte(this.cost());
    },
    buy() {
      player[this.layer].points = player[this.layer].points.sub(this.cost());
      setBuyableAmount(
        this.layer,
        this.id,
        getBuyableAmount(this.layer, this.id).add(1)
      );
    },
    unlocked() { return hasUpgrade('G', 11) }
  },
},
name: "Carbon Dioxide",
    symbol: "CD",
    row: 2,
    position: 0,
    color: "#6d6052",

    resource: "Carbon Dioxide",
    baseResource: "Carbon", // Text shown on the prestige button
    baseAmount() {return player.C.points},
    requires: new Decimal(17), // Needs Hydrogen × Oxygen >= 1,000 (e.g., 50 H and 20 O)
    type: "normal",
    exponent: 8,
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},
    gainMult() { 
    return new Decimal(1) 
    },
    gainExp() { return new Decimal(1)  
    },
    layerShown() { return hasChallenge('W', 12) || player[this.layer].points.gt(0) },
})

addLayer("G", {upgrades: {11: {
    title: "Sugar",
    description: "Multiply Atoms by 100 and Unlock a Buyable in CD",
    cost: new Decimal(1),
    },
    12: {
    title: "Energy",
    description: "Multiply Oxygen and Atoms by Glucose",
    cost: new Decimal(6),
    unlocked() { return hasUpgrade('G', 11) },
    effect() {
    return player.G.points // Calculates the bonus
    },
    effectDisplay() {
        return format(upgradeEffect(this.layer, this.id)) + "x" // Displays "Currently: 2.50x" on the button
    },
    },
    13: {
    title: "More Sugar Crystals",
    description: "Glucose is 1e6 cheaper and Unlock Some Milestones here and Challenges in Water",
    cost: new Decimal(8),
    unlocked() { return hasUpgrade('G', 12) },
    },
    14: {
    title: "The Last of Sugar! For now...",
    description: "Multiply Atoms by Oxygen and Unlock more CD upgrades.",
    cost: new Decimal(15),
    unlocked() { return hasUpgrade('G', 13) },
    },
},
milestones: {
0: {
        requirementDescription: "9 Glucose",
        effectDescription: "Multiply Oxygen by 1e6.",
        done() { return player.G.points.gte(9) },
        unlocked() { return hasUpgrade('G', 13) },
    },
    1: {
        requirementDescription: "12 Glucose",
        effectDescription: "Multiply Oxygen by 1e6 again.",
        done() { return player.G.points.gte(12) },
        unlocked() { return hasUpgrade('G', 13) && hasMilestone('G', 0) },
    },
},
name: "Glucose",
    symbol: "G",
    row: 2,
    position: 0,
    color: "#fdffea",

    resource: "Glucose",
    baseResource: "Oxygen", // Text shown on the prestige button
    baseAmount() {return player.O.points},
    requires: new Decimal(1e20), // Needs Hydrogen × Oxygen >= 1,000 (e.g., 50 H and 20 O)
    type: "static",
    exponent: 1.5,
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},
    gainMult() { 
    if (hasUpgrade('G', 13))mult = mult.div(1000000)
    return new Decimal(1) 
    },
    gainExp() { return new Decimal(1)  
    },
    layerShown() { return hasUpgrade('CD', 14) || player[this.layer].points.gt(0) },
})

addLayer("D", {
name: "Deoxyribose",
    symbol: "D",
    row: 3,
    position: 0,
    branches: ["G", "W", "CD"],
    color: "#aef0ac",

    resource: "Deoxyribose",
    baseResource: "Carbon", // Text shown on the prestige button
    baseAmount() {return player.C.points},
    requires: new Decimal(52), // Needs Hydrogen × Oxygen >= 1,000 (e.g., 50 H and 20 O)
    type: "normal",
    exponent: 15,
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},
    gainMult() { 
    return new Decimal(1) 
    },
    gainExp() { return new Decimal(1)  
    },
    layerShown() { return hasChallenge('W', 12) || player[this.layer].points.gt(0) },
})
