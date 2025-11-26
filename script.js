/**
 * How Rare Is Your Ideal Mate Calculator
 *
 * Demographic data sources:
 * - Height: NCD Risk Factor Collaboration (2,181 studies, 65M participants)
 * - BMI: WHO Global Health Observatory 2022
 * - Eye Color: Simcoe et al. 2021, Katsara & Nothnagel 2019, Edwards et al. 2015
 * - Population: UN World Population Prospects 2024
 * - Occupation: US Bureau of Labor Statistics OEWS May 2024
 */

// ============================================================================
// DEMOGRAPHIC DATA
// ============================================================================

/**
 * Height data by region
 * Mean in cm, SD (standard deviation) in cm
 * Source: NCD-RisC, Lancet 2020; CDC NHANES 2015-2018
 */
const heightData = {
    global: {
        male: { mean: 171, sd: 7.59 },
        female: { mean: 159, sd: 7.07 }
    },
    usa: {
        male: { mean: 175.4, sd: 7.49 },
        female: { mean: 161.3, sd: 6.96 }
    },
    netherlands: {
        male: { mean: 183.8, sd: 7.49 },
        female: { mean: 170.4, sd: 6.96 }
    },
    germany: {
        male: { mean: 181.0, sd: 7.49 },
        female: { mean: 167.2, sd: 6.96 }
    },
    iceland: {
        male: { mean: 181.0, sd: 7.49 },
        female: { mean: 168.0, sd: 6.96 }
    },
    finland: {
        male: { mean: 180.0, sd: 7.49 },
        female: { mean: 166.0, sd: 6.96 }
    },
    poland: {
        male: { mean: 178.0, sd: 7.49 },
        female: { mean: 165.0, sd: 6.96 }
    },
    italy: {
        male: { mean: 177.0, sd: 7.49 },
        female: { mean: 163.0, sd: 6.96 }
    },
    spain: {
        male: { mean: 176.0, sd: 7.49 },
        female: { mean: 163.0, sd: 6.96 }
    },
    greece: {
        male: { mean: 177.0, sd: 7.49 },
        female: { mean: 164.0, sd: 6.96 }
    },
    russia: {
        male: { mean: 176.0, sd: 7.49 },
        female: { mean: 164.0, sd: 6.96 }
    },
    china: {
        male: { mean: 174.5, sd: 6.37 },
        female: { mean: 163.0, sd: 5.74 }
    },
    japan: {
        male: { mean: 170.8, sd: 6.37 },
        female: { mean: 158.3, sd: 5.74 }
    },
    south_korea: {
        male: { mean: 175.0, sd: 6.37 },
        female: { mean: 162.5, sd: 5.74 }
    },
    india: {
        male: { mean: 165.2, sd: 6.5 },
        female: { mean: 152.0, sd: 6.0 }
    },
    indonesia: {
        male: { mean: 163.0, sd: 6.5 },
        female: { mean: 152.8, sd: 6.0 }
    }
};

/**
 * BMI category prevalence by region
 * Source: WHO Global Health Observatory 2022
 */
const bmiData = {
    global: {
        underweight: 0.09,
        normal: 0.48,
        overweight: 0.27,
        obese: 0.16
    },
    usa: {
        underweight: 0.02,
        normal: 0.27,
        overweight: 0.31,
        obese: 0.40
    },
    netherlands: {
        underweight: 0.02,
        normal: 0.45,
        overweight: 0.35,
        obese: 0.18
    },
    germany: {
        underweight: 0.02,
        normal: 0.40,
        overweight: 0.37,
        obese: 0.21
    },
    iceland: {
        underweight: 0.02,
        normal: 0.38,
        overweight: 0.38,
        obese: 0.22
    },
    finland: {
        underweight: 0.02,
        normal: 0.40,
        overweight: 0.35,
        obese: 0.23
    },
    poland: {
        underweight: 0.02,
        normal: 0.38,
        overweight: 0.38,
        obese: 0.22
    },
    italy: {
        underweight: 0.03,
        normal: 0.48,
        overweight: 0.35,
        obese: 0.14
    },
    spain: {
        underweight: 0.02,
        normal: 0.44,
        overweight: 0.37,
        obese: 0.17
    },
    greece: {
        underweight: 0.02,
        normal: 0.40,
        overweight: 0.38,
        obese: 0.20
    },
    russia: {
        underweight: 0.02,
        normal: 0.38,
        overweight: 0.38,
        obese: 0.22
    },
    china: {
        underweight: 0.06,
        normal: 0.58,
        overweight: 0.30,
        obese: 0.06
    },
    japan: {
        underweight: 0.10,
        normal: 0.66,
        overweight: 0.20,
        obese: 0.04
    },
    south_korea: {
        underweight: 0.08,
        normal: 0.60,
        overweight: 0.26,
        obese: 0.06
    },
    india: {
        underweight: 0.18,
        normal: 0.55,
        overweight: 0.20,
        obese: 0.07
    },
    indonesia: {
        underweight: 0.12,
        normal: 0.56,
        overweight: 0.23,
        obese: 0.09
    }
};

/**
 * Eye color distribution by region
 * Source: Simcoe et al. 2021, Katsara & Nothnagel 2019, Edwards et al. 2015
 */
const eyeColorData = {
    global: {
        brown: 0.75,
        blue: 0.09,
        hazel: 0.05,
        green: 0.02,
        gray: 0.03,
        amber: 0.05
    },
    usa: {
        brown: 0.45,
        blue: 0.27,
        hazel: 0.18,
        green: 0.09,
        gray: 0.01,
        amber: 0.00
    },
    netherlands: {
        brown: 0.20,
        blue: 0.60,
        hazel: 0.08,
        green: 0.08,
        gray: 0.04,
        amber: 0.00
    },
    germany: {
        brown: 0.30,
        blue: 0.45,
        hazel: 0.10,
        green: 0.10,
        gray: 0.05,
        amber: 0.00
    },
    iceland: {
        brown: 0.092,
        blue: 0.745,
        hazel: 0.05,
        green: 0.08,
        gray: 0.033,
        amber: 0.00
    },
    finland: {
        brown: 0.11,
        blue: 0.89,
        hazel: 0.00,
        green: 0.00,
        gray: 0.00,
        amber: 0.00
    },
    poland: {
        brown: 0.35,
        blue: 0.525,
        hazel: 0.05,
        green: 0.05,
        gray: 0.025,
        amber: 0.00
    },
    italy: {
        brown: 0.592,
        blue: 0.15,
        hazel: 0.15,
        green: 0.08,
        gray: 0.028,
        amber: 0.00
    },
    spain: {
        brown: 0.55,
        blue: 0.08,
        hazel: 0.225,
        green: 0.10,
        gray: 0.045,
        amber: 0.00
    },
    greece: {
        brown: 0.846,
        blue: 0.05,
        hazel: 0.05,
        green: 0.04,
        gray: 0.014,
        amber: 0.00
    },
    russia: {
        brown: 0.30,
        blue: 0.45,
        hazel: 0.10,
        green: 0.10,
        gray: 0.05,
        amber: 0.00
    },
    china: {
        brown: 0.97,
        blue: 0.00,
        hazel: 0.02,
        green: 0.00,
        gray: 0.00,
        amber: 0.01
    },
    japan: {
        brown: 0.97,
        blue: 0.00,
        hazel: 0.02,
        green: 0.00,
        gray: 0.00,
        amber: 0.01
    },
    south_korea: {
        brown: 0.97,
        blue: 0.00,
        hazel: 0.02,
        green: 0.00,
        gray: 0.00,
        amber: 0.01
    },
    india: {
        brown: 0.95,
        blue: 0.00,
        hazel: 0.03,
        green: 0.01,
        gray: 0.00,
        amber: 0.01
    },
    indonesia: {
        brown: 0.98,
        blue: 0.00,
        hazel: 0.01,
        green: 0.00,
        gray: 0.00,
        amber: 0.01
    }
};

/**
 * Age distribution (% of adults 18+)
 * Source: UN World Population Prospects 2024
 */
const ageDistribution = {
    // Global brackets as % of adult population (6.4 billion adults)
    '18-24': 0.133,
    '25-34': 0.188,
    '35-44': 0.179,
    '45-54': 0.149,
    '55-64': 0.124,
    '65+': 0.135
};

/**
 * Gender ratios by age group (males per 100 people)
 * Source: UN WPP 2024
 */
const genderRatios = {
    global: {
        '18-24': 0.515,  // 106 males per 100 females = 51.5% male
        '25-34': 0.512,
        '35-44': 0.508,
        '45-54': 0.504,
        '55-64': 0.495,
        '65+': 0.44
    },
    russia: {
        '18-24': 0.51,
        '25-34': 0.505,
        '35-44': 0.48,
        '45-54': 0.46,
        '55-64': 0.42,
        '65+': 0.35
    },
    china: {
        '18-24': 0.535,  // 115 males per 100 females
        '25-34': 0.525,
        '35-44': 0.515,
        '45-54': 0.51,
        '55-64': 0.50,
        '65+': 0.47
    },
    india: {
        '18-24': 0.525,
        '25-34': 0.52,
        '35-44': 0.515,
        '45-54': 0.51,
        '55-64': 0.50,
        '65+': 0.48
    }
};

/**
 * Occupation data (% of workforce, % women in profession)
 * Source: US BLS OEWS May 2024
 */
const occupationData = {
    doctor: { percentage: 0.0047, femalePercentage: 0.44 },
    nurse: { percentage: 0.0213, femalePercentage: 0.87 },
    lawyer: { percentage: 0.0049, femalePercentage: 0.42 },
    accountant: { percentage: 0.0094, femalePercentage: 0.57 },
    manager: { percentage: 0.071, femalePercentage: 0.42 },
    engineer: { percentage: 0.0113, femalePercentage: 0.17 },
    software_dev: { percentage: 0.0107, femalePercentage: 0.20 },
    scientist: { percentage: 0.0094, femalePercentage: 0.51 },
    architect: { percentage: 0.0008, femalePercentage: 0.27 },
    teacher: { percentage: 0.058, femalePercentage: 0.73 },
    pilot: { percentage: 0.001, femalePercentage: 0.10 },
    firefighter: { percentage: 0.0022, femalePercentage: 0.06 },
    police: { percentage: 0.0043, femalePercentage: 0.14 }
};

/**
 * Regional population data (in millions)
 * Source: UN WPP 2024
 */
const regionPopulation = {
    global: 6400,  // Adult population
    usa: 265,
    netherlands: 14,
    germany: 70,
    iceland: 0.3,
    finland: 4.5,
    poland: 31,
    italy: 50,
    spain: 39,
    greece: 9,
    russia: 115,
    china: 1100,
    japan: 100,
    south_korea: 43,
    india: 1000,
    indonesia: 200
};

const regionNames = {
    global: 'worldwide',
    usa: 'United States',
    netherlands: 'Netherlands',
    germany: 'Germany',
    iceland: 'Iceland',
    finland: 'Finland/Estonia',
    poland: 'Poland',
    italy: 'Italy',
    spain: 'Spain',
    greece: 'Greece',
    russia: 'Russia',
    china: 'China',
    japan: 'Japan',
    south_korea: 'South Korea',
    india: 'India',
    indonesia: 'Indonesia'
};

// ============================================================================
// CALCULATION FUNCTIONS
// ============================================================================

/**
 * Calculate the cumulative distribution function for a normal distribution
 * Uses the error function approximation
 */
function normalCDF(x, mean, sd) {
    const z = (x - mean) / sd;
    return 0.5 * (1 + erf(z / Math.sqrt(2)));
}

/**
 * Error function approximation (Horner's method)
 */
function erf(x) {
    const a1 =  0.254829592;
    const a2 = -0.284496736;
    const a3 =  1.421413741;
    const a4 = -1.453152027;
    const a5 =  1.061405429;
    const p  =  0.3275911;

    const sign = x < 0 ? -1 : 1;
    x = Math.abs(x);

    const t = 1.0 / (1.0 + p * x);
    const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);

    return sign * y;
}

/**
 * Calculate height probability based on preference
 */
function calculateHeightProbability(region, gender, preference, minHeight, maxHeight) {
    if (preference === 'any') return 1;

    const data = heightData[region] || heightData.global;
    const genderData = data[gender];

    switch (preference) {
        case 'min':
            // P(height >= min) = 1 - CDF(min)
            return 1 - normalCDF(minHeight, genderData.mean, genderData.sd);
        case 'max':
            // P(height <= max) = CDF(max)
            return normalCDF(maxHeight, genderData.mean, genderData.sd);
        case 'range':
            // P(min <= height <= max) = CDF(max) - CDF(min)
            return normalCDF(maxHeight, genderData.mean, genderData.sd) -
                   normalCDF(minHeight, genderData.mean, genderData.sd);
        default:
            return 1;
    }
}

/**
 * Calculate BMI category probability
 */
function calculateBMIProbability(region, preference) {
    if (preference === 'any') return 1;

    const data = bmiData[region] || bmiData.global;

    switch (preference) {
        case 'underweight':
            return data.underweight;
        case 'normal':
            return data.normal;
        case 'overweight':
            return data.overweight;
        case 'obese':
            return data.obese;
        case 'not_obese':
            return 1 - data.obese;
        case 'fit':
            return data.underweight + data.normal;
        default:
            return 1;
    }
}

/**
 * Calculate eye color probability
 */
function calculateEyeColorProbability(region, color) {
    if (color === 'any') return 1;

    const data = eyeColorData[region] || eyeColorData.global;
    return data[color] || 0.01;  // Default to 1% for unknown colors
}

/**
 * Calculate age range probability (as % of adult population)
 */
function calculateAgeProbability(minAge, maxAge) {
    let probability = 0;

    // Map age ranges to our brackets
    const brackets = [
        { min: 18, max: 24, key: '18-24' },
        { min: 25, max: 34, key: '25-34' },
        { min: 35, max: 44, key: '35-44' },
        { min: 45, max: 54, key: '45-54' },
        { min: 55, max: 64, key: '55-64' },
        { min: 65, max: 100, key: '65+' }
    ];

    for (const bracket of brackets) {
        // Calculate overlap between desired range and bracket
        const overlapMin = Math.max(minAge, bracket.min);
        const overlapMax = Math.min(maxAge, bracket.max);

        if (overlapMin <= overlapMax) {
            // Calculate what fraction of the bracket is covered
            const bracketSize = bracket.max - bracket.min + 1;
            const overlapSize = overlapMax - overlapMin + 1;
            const fraction = overlapSize / bracketSize;

            probability += ageDistribution[bracket.key] * fraction;
        }
    }

    return probability;
}

/**
 * Calculate gender probability (accounting for regional ratios)
 */
function calculateGenderProbability(region, gender, minAge, maxAge) {
    const ratios = genderRatios[region] || genderRatios.global;

    // Calculate weighted average based on age range
    const brackets = [
        { min: 18, max: 24, key: '18-24' },
        { min: 25, max: 34, key: '25-34' },
        { min: 35, max: 44, key: '35-44' },
        { min: 45, max: 54, key: '45-54' },
        { min: 55, max: 64, key: '55-64' },
        { min: 65, max: 100, key: '65+' }
    ];

    let totalWeight = 0;
    let weightedRatio = 0;

    for (const bracket of brackets) {
        const overlapMin = Math.max(minAge, bracket.min);
        const overlapMax = Math.min(maxAge, bracket.max);

        if (overlapMin <= overlapMax) {
            const bracketSize = bracket.max - bracket.min + 1;
            const overlapSize = overlapMax - overlapMin + 1;
            const weight = (overlapSize / bracketSize) * ageDistribution[bracket.key];

            weightedRatio += ratios[bracket.key] * weight;
            totalWeight += weight;
        }
    }

    const maleRatio = totalWeight > 0 ? weightedRatio / totalWeight : 0.5;

    return gender === 'male' ? maleRatio : (1 - maleRatio);
}

/**
 * Calculate occupation probability (adjusted for gender)
 */
function calculateOccupationProbability(occupation, gender) {
    if (occupation === 'any') return 1;

    const data = occupationData[occupation];
    if (!data) return 1;

    // Adjust percentage based on gender distribution in profession
    const genderMultiplier = gender === 'female' ? data.femalePercentage : (1 - data.femalePercentage);

    return data.percentage * genderMultiplier / 0.5;  // Normalize by overall gender ratio
}

/**
 * Format large numbers with commas
 */
function formatNumber(num) {
    if (num >= 1e9) {
        return (num / 1e9).toFixed(1) + ' billion';
    } else if (num >= 1e6) {
        return (num / 1e6).toFixed(1) + ' million';
    } else if (num >= 1e3) {
        return Math.round(num).toLocaleString();
    } else {
        return Math.round(num).toString();
    }
}

/**
 * Format "1 in X" string
 */
function formatOneInX(probability) {
    if (probability >= 1) return '1 in 1';
    if (probability <= 0) return 'Virtually impossible';

    const oneInX = Math.round(1 / probability);

    if (oneInX >= 1e9) {
        return '1 in ' + (oneInX / 1e9).toFixed(1) + ' billion';
    } else if (oneInX >= 1e6) {
        return '1 in ' + (oneInX / 1e6).toFixed(1) + ' million';
    } else if (oneInX >= 1e3) {
        return '1 in ' + oneInX.toLocaleString();
    } else {
        return '1 in ' + oneInX;
    }
}

/**
 * Format percentage
 */
function formatPercentage(prob) {
    if (prob >= 0.1) {
        return (prob * 100).toFixed(1) + '%';
    } else if (prob >= 0.001) {
        return (prob * 100).toFixed(3) + '%';
    } else if (prob >= 0.000001) {
        return (prob * 100).toFixed(6) + '%';
    } else {
        return (prob * 100).toExponential(2) + '%';
    }
}

/**
 * Get fun comparison based on rarity
 */
function getFunComparison(probability) {
    const oneInX = 1 / probability;

    const comparisons = [
        { threshold: 2, text: "That's about as common as flipping heads on a coin!" },
        { threshold: 6, text: "About as likely as rolling any specific number on a die." },
        { threshold: 10, text: "Similar odds to picking a specific card suit from a deck." },
        { threshold: 50, text: "About as rare as being left-handed." },
        { threshold: 100, text: "Similar to the odds of being born on a specific day of the year (ignoring leap years)." },
        { threshold: 500, text: "Roughly the odds of being struck by lightning in your lifetime." },
        { threshold: 1000, text: "About as rare as having a four-leaf clover in a small patch." },
        { threshold: 5000, text: "Similar to the odds of getting a royal flush in poker within 100 hands." },
        { threshold: 10000, text: "About as rare as being born with heterochromia (two different colored eyes)." },
        { threshold: 50000, text: "Rarer than being an identical twin." },
        { threshold: 100000, text: "About as rare as getting a hole-in-one in golf." },
        { threshold: 500000, text: "Rarer than being struck by lightning twice in your life." },
        { threshold: 1000000, text: "You're looking for a true one-in-a-million person!" },
        { threshold: 10000000, text: "Rarer than winning a state lottery jackpot." },
        { threshold: 100000000, text: "About as rare as being attacked by a shark AND struck by lightning." },
        { threshold: 1e9, text: "Rarer than winning the Powerball jackpot." },
        { threshold: 1e12, text: "You have better odds of being hit by a meteor. Maybe lower your standards?" },
        { threshold: Infinity, text: "This combination is so rare it may not exist on Earth. Consider broadening your criteria!" }
    ];

    for (const comp of comparisons) {
        if (oneInX < comp.threshold) {
            return comp.text;
        }
    }

    return comparisons[comparisons.length - 1].text;
}

/**
 * Convert feet/inches to cm
 */
function feetToCm(feet, inches) {
    return (feet * 12 + inches) * 2.54;
}

// ============================================================================
// UI FUNCTIONS
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('calculator-form');
    const heightPreference = document.getElementById('height-preference');
    const heightInputs = document.getElementById('height-inputs');
    const unitBtns = document.querySelectorAll('.unit-btn');
    const cmInputs = document.querySelectorAll('.height-input-cm');
    const ftInputs = document.querySelectorAll('.height-input-ft');
    const maxFields = document.querySelectorAll('.height-max-field');

    // Height preference change
    heightPreference.addEventListener('change', function() {
        if (this.value === 'any') {
            heightInputs.style.display = 'none';
        } else {
            heightInputs.style.display = 'block';
            // Show/hide max field based on preference
            maxFields.forEach(field => {
                field.style.display = this.value === 'range' ? 'block' : 'none';
            });
        }
    });

    // Unit toggle
    unitBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            unitBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const unit = this.dataset.unit;
            cmInputs.forEach(input => {
                input.style.display = unit === 'cm' ? 'block' : 'none';
            });
            ftInputs.forEach(input => {
                input.style.display = unit === 'ft' ? 'block' : 'none';
            });
        });
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        calculateRarity();
    });
});

/**
 * Main calculation function
 */
function calculateRarity() {
    // Get form values
    const region = document.getElementById('region').value;
    const gender = document.querySelector('input[name="gender"]:checked')?.value;
    const minAge = parseInt(document.getElementById('age-min').value) || 18;
    const maxAge = parseInt(document.getElementById('age-max').value) || 100;
    const heightPreference = document.getElementById('height-preference').value;
    const bmiPreference = document.getElementById('bmi-preference').value;
    const eyeColor = document.getElementById('eye-color').value;
    const occupation = document.getElementById('occupation').value;

    // Validate
    if (!region || !gender) {
        alert('Please select a region and gender.');
        return;
    }

    // Get height values
    let minHeight = 0, maxHeight = 300;
    const activeUnit = document.querySelector('.unit-btn.active')?.dataset.unit || 'cm';

    if (heightPreference !== 'any') {
        if (activeUnit === 'cm') {
            minHeight = parseFloat(document.getElementById('height-min-cm').value) || 0;
            maxHeight = parseFloat(document.getElementById('height-max-cm').value) || 300;
        } else {
            const minFt = parseFloat(document.getElementById('height-min-ft').value) || 0;
            const minIn = parseFloat(document.getElementById('height-min-in').value) || 0;
            const maxFt = parseFloat(document.getElementById('height-max-ft').value) || 8;
            const maxIn = parseFloat(document.getElementById('height-max-in').value) || 0;
            minHeight = feetToCm(minFt, minIn);
            maxHeight = feetToCm(maxFt, maxIn);
        }
    }

    // Calculate individual probabilities
    const probabilities = {
        gender: calculateGenderProbability(region, gender, minAge, maxAge),
        age: calculateAgeProbability(minAge, maxAge),
        height: calculateHeightProbability(region, gender, heightPreference, minHeight, maxHeight),
        bmi: calculateBMIProbability(region, bmiPreference),
        eyeColor: calculateEyeColorProbability(region, eyeColor),
        occupation: calculateOccupationProbability(occupation, gender)
    };

    // Calculate total probability
    let totalProbability = 1;
    for (const key in probabilities) {
        totalProbability *= probabilities[key];
    }

    // Display results
    displayResults(region, gender, probabilities, totalProbability, {
        minAge, maxAge, heightPreference, minHeight, maxHeight, bmiPreference, eyeColor, occupation
    });
}

/**
 * Display calculation results
 */
function displayResults(region, gender, probabilities, totalProbability, criteria) {
    const resultsSection = document.getElementById('results');
    const oneInX = document.getElementById('one-in-x');
    const probabilityPercent = document.getElementById('probability-percent');
    const globalMatches = document.getElementById('global-matches');
    const regionalMatches = document.getElementById('regional-matches');
    const regionalLabel = document.getElementById('regional-label');
    const breakdownList = document.getElementById('breakdown-list');
    const comparisonText = document.getElementById('comparison-text');

    // Update main score
    oneInX.textContent = formatOneInX(totalProbability);
    probabilityPercent.textContent = formatPercentage(totalProbability);

    // Update match estimates
    const globalPop = 6400000000;  // 6.4 billion adults
    const regionalPop = (regionPopulation[region] || 6400) * 1000000;

    globalMatches.textContent = formatNumber(globalPop * totalProbability);
    regionalMatches.textContent = formatNumber(regionalPop * totalProbability);
    regionalLabel.textContent = `potential matches in ${regionNames[region] || region}`;

    // Build breakdown
    breakdownList.innerHTML = '';

    const breakdownItems = [
        {
            label: `${gender === 'male' ? 'Male' : 'Female'} (${criteria.minAge}-${criteria.maxAge})`,
            prob: probabilities.gender * probabilities.age,
            isActive: true
        },
        {
            label: getHeightLabel(criteria),
            prob: probabilities.height,
            isActive: criteria.heightPreference !== 'any'
        },
        {
            label: getBMILabel(criteria.bmiPreference),
            prob: probabilities.bmi,
            isActive: criteria.bmiPreference !== 'any'
        },
        {
            label: getEyeColorLabel(criteria.eyeColor),
            prob: probabilities.eyeColor,
            isActive: criteria.eyeColor !== 'any'
        },
        {
            label: getOccupationLabel(criteria.occupation),
            prob: probabilities.occupation,
            isActive: criteria.occupation !== 'any'
        }
    ];

    for (const item of breakdownItems) {
        if (!item.isActive) continue;

        const div = document.createElement('div');
        div.className = 'breakdown-item';

        const rarityClass = item.prob < 0.1 ? 'rare' : (item.prob > 0.5 ? 'common' : '');

        div.innerHTML = `
            <span class="breakdown-factor">${item.label}</span>
            <span class="breakdown-value ${rarityClass}">${formatPercentage(item.prob)}</span>
        `;

        breakdownList.appendChild(div);
    }

    // Add total
    const totalDiv = document.createElement('div');
    totalDiv.className = 'breakdown-item';
    totalDiv.innerHTML = `
        <span class="breakdown-factor"><strong>Combined probability</strong></span>
        <span class="breakdown-value rare"><strong>${formatPercentage(totalProbability)}</strong></span>
    `;
    breakdownList.appendChild(totalDiv);

    // Update fun comparison
    comparisonText.textContent = getFunComparison(totalProbability);

    // Show results section
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

function getHeightLabel(criteria) {
    if (criteria.heightPreference === 'any') return 'Any height';

    const formatHeight = (cm) => {
        const totalInches = cm / 2.54;
        const feet = Math.floor(totalInches / 12);
        const inches = Math.round(totalInches % 12);
        return `${Math.round(cm)}cm / ${feet}'${inches}"`;
    };

    switch (criteria.heightPreference) {
        case 'min':
            return `Height ≥ ${formatHeight(criteria.minHeight)}`;
        case 'max':
            return `Height ≤ ${formatHeight(criteria.maxHeight)}`;
        case 'range':
            return `Height ${formatHeight(criteria.minHeight)} - ${formatHeight(criteria.maxHeight)}`;
        default:
            return 'Height preference';
    }
}

function getBMILabel(preference) {
    const labels = {
        any: 'Any body type',
        underweight: 'Slim/Underweight (BMI < 18.5)',
        normal: 'Normal weight (BMI 18.5-24.9)',
        overweight: 'Overweight (BMI 25-29.9)',
        obese: 'Obese (BMI 30+)',
        not_obese: 'Not obese (BMI < 30)',
        fit: 'Fit/Normal or below (BMI < 25)'
    };
    return labels[preference] || preference;
}

function getEyeColorLabel(color) {
    if (color === 'any') return 'Any eye color';
    return color.charAt(0).toUpperCase() + color.slice(1) + ' eyes';
}

function getOccupationLabel(occupation) {
    const labels = {
        any: 'Any profession',
        doctor: 'Doctor/Physician',
        nurse: 'Registered Nurse',
        lawyer: 'Lawyer',
        accountant: 'Accountant',
        manager: 'Manager/Executive',
        engineer: 'Engineer',
        software_dev: 'Software Developer',
        scientist: 'Scientist',
        architect: 'Architect',
        teacher: 'Teacher',
        pilot: 'Pilot',
        firefighter: 'Firefighter',
        police: 'Police Officer'
    };
    return labels[occupation] || occupation;
}
