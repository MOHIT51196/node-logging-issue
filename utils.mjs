export function someProcessing(products) {
    return products.reduce((results, product) => {
        const size = results.length ? (results[results.length - 1].length % 25) : 0;
        // console.log(`Current result size: ${size}`);    // terrible for event loop
        if (size < 25 && size > 0) results[results.length - 1].push(product);
        else results.push([product]);
        return results;
    }, []);
}