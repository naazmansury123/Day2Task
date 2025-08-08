function processUserInput(name, callback) {
    console.log(`Processing for ${name}`);
    callback();
}

processUserInput("Naaz", function() {
    console.log("Callback executed!");
});
