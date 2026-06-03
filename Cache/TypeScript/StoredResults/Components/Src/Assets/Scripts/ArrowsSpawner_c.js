if (script.onAwake) {
    script.onAwake();
    return;
}
function checkUndefined(property, showIfData) {
    for (var i = 0; i < showIfData.length; i++) {
        if (showIfData[i][0] && script[showIfData[i][0]] != showIfData[i][1]) {
            return;
        }
    }
    if (script[property] == undefined) {
        throw new Error("Input " + property + " was not provided for the object " + script.getSceneObject().name);
    }
}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">ArrowsSpawner – spawns directional arrows along path</span><br/><span style=\"color: #94A3B8; font-size: 11px;\">Manages a rolling window of side arrows visible near the player.</span>"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">References</span>"}
// @input Component.Camera mainCamera {"hint":"Main camera used to determine the player's world position each frame"}
// @input float maxArrows {"hint":"Maximum number of arrows that can be active simultaneously"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Settings</span>"}
// @input float revealDistance = 1000 {"hint":"Distance in cm within which an arrow becomes eligible to spawn"}
// @input float minimalDistanceBetweenArrows = 100 {"hint":"Minimum spline distance in cm required between consecutive arrows"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Prefabs & Materials</span>"}
// @input Asset.ObjectPrefab pfbSideArrow {"hint":"Prefab instantiated for each left and right directional arrow"}
// @input Asset.Material arrowMaterial {"hint":"Material applied to spawned arrows so artist changes propagate in real time"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Logging</span>"}
// @input bool enableLogging {"hint":"Enable general logging"}
// @input bool enableLoggingLifecycle {"hint":"Enable lifecycle logging (onAwake, onStart, onUpdate, onDestroy)"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../Modules/Src/Assets/Scripts/ArrowsSpawner");
Object.setPrototypeOf(script, Module.ArrowsSpawner.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    checkUndefined("mainCamera", []);
    checkUndefined("maxArrows", []);
    checkUndefined("revealDistance", []);
    checkUndefined("minimalDistanceBetweenArrows", []);
    checkUndefined("pfbSideArrow", []);
    checkUndefined("arrowMaterial", []);
    checkUndefined("enableLogging", []);
    checkUndefined("enableLoggingLifecycle", []);
    if (script.onAwake) {
       script.onAwake();
    }
});
