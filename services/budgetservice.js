function optimizeTrip(aiData, budget) {

    let remaining = budget;

    const result = {
        hotel: null,
        restaurants: [],
        attractions: [],
        hiddenGems: [],
        remainingBudget: budget
    };

    aiData.hotels.sort((a,b)=>a.price-b.price);

    for(const hotel of aiData.hotels){

        if(hotel.price <= remaining){
            result.hotel = hotel;
            remaining -= hotel.price;
            break;
        }
    }

    aiData.restaurants.sort((a,b)=>a.price-b.price);

    for(const food of aiData.restaurants){

        if(food.price <= remaining){
            result.restaurants.push(food);
            remaining -= food.price;
        }
    }

    aiData.attractions.sort((a,b)=>a.price-b.price);

    for(const place of aiData.attractions){

        if(place.price <= remaining){
            result.attractions.push(place);
            remaining -= place.price;
        }
    }

    result.remainingBudget = remaining;

    return result;
}

function generateBudgetBreakdown(budget){

    return {
        stay: Math.round(budget * 0.40),
        food: Math.round(budget * 0.20),
        transport: Math.round(budget * 0.15),
        activities: Math.round(budget * 0.15),
        emergency: Math.round(budget * 0.10)
    };
}

module.exports = {optimizeTrip,generateBudgetBreakdown};