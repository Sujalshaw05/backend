function calculateCartTotal(params){
    const {items }=params;
    if(!Array.isArray(items)||items.length==0){
        throw new Error("Invalid cart Item");
        
    }
    let total=0;
    for (const item of items ){
        if(typeof item.price!=="number"||typeof item.quantity!=="number"||
            !item.price<0||!item.quantity<=0
        ){
            total+=item.price*item.quantity
        }
    }
    return {total};
}
function applyDiscount(params){
     const { total, discountPercentage } = params;
     if (
        typeof total !== "number" ||
        typeof discountPercentage !== "number" ||
        total < 0 ||
        discountPercentage < 0 ||
        discountPercentage > 100
    ) {
        throw new Error("Invalid discount parameters");
    }

    const discount = total * discountPercentage / 100;

    return {
        originalTotal: total,
        discount,
        finalTotal: total - discount
    };

}
module.exports={
    calculateCartTotal,
    applyDiscount
}