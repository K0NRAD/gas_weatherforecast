

function collectWeatherData():void{
    console.log("collectWeatherData started: %s", new Date().toISOString());

    try {
        const data = fetchAllCities();
        writeWeatherData(data);
        console.log("collectWeatherData finished - %d cities", data.length);
    } catch( error) {
        console.error("collectWeatherData failed: %s", (error as Error).message);
    }
}

function registerDalyTrigger() : void {
    ScriptApp.getProjectTriggers().forEach( trigger => {
        ScriptApp.deleteTrigger(trigger);
    })

    ScriptApp.newTrigger(DAILY_TRIGGER_FUNCTION)
    .timeBased()
    .everyDays(1)
    .atHour(DAILY_TRIGGER_HOUR)
    .create();

    console.log(
        "Trigger registered: '%s' at %d hour",
        DAILY_TRIGGER_FUNCTION,
        DAILY_TRIGGER_HOUR
    );
}

function unregisterAllTriggers():void{
    const triggers = ScriptApp.getProjectTriggers();
    triggers.forEach(trigger => {
        ScriptApp.deleteTrigger(trigger);
    })
    console.log("%d trigger deleted", triggers.length);
}