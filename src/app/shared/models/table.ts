export interface Iemployees2{
    name: string;
    dept: string;
    email: string;
}

export interface Itasks2{
    title: string;
    status: string;
}

export interface Icources{
    name: string;
    duration: string;
}


export interface Iplanets{
    planetName: string;
    distanceFromSunKm: number;
    diameterKm: number;
    hasRings: boolean;
    numberOfMoons: number;
}

export interface Imountains{
    mountainName: string;
    heightMeters: number;
    locationContinent: string;
    firstAscentYear: number | null;
    isVolcano: boolean;
} 

export interface Iuniversities{
    uniName: string;
    foundedYear: number;
    countryLocated: string;
    studentCount: number;
    worldRanking: number;
}

export interface Ianimals{
     species: string;
    averageWeightKg: number;
    habitatType: string;
    lifespanYears: number;
    endangeredStatus: string;
}

export interface Iapps{
    appName: string;
    categoryType: string;
    downloadsMillion: number;
    developerCompany: string;
    subscriptionRequired: boolean;
}

export interface Icontinents{
    continentLabel: string;
    surfaceAreaMillionSqKm: number;
    countriesCount: number;
    populationBillion: number;
    largestCountry: string;
}

export interface Idesserts{
    dessertName: string;
    sugarContentGrams: number;
    servingTemp: string;
    mainIngredient: string;
    calorieCount: number;
}